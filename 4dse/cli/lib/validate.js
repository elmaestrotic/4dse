'use strict';

/**
 * Validador 4D-SE: decide si la compuerta "declarar antes de proceder" está abierta.
 *
 * Errores (cierran la compuerta):
 *   R01 faltan archivos de división          R08 NFR sin verificación
 *   R02 pendientes sin resolver              R10 API sin "Cubre" (REQ) o sin "Usa" (ENT)
 *   R03 IDs duplicados                       R11 D4 sin agentes, o agentes incompletos
 *   R04 referencias a IDs no declarados      R12 D4 sin metodología
 *   R05 REQ sin escenario que lo cubra       R13 CHG sin estado o divisiones afectadas
 *   R06 SCN sin "Cubre" o sin gherkin        R14 ID declarado en la división equivocada
 * Advertencias (no cierran la compuerta):
 *   R07 RN que nadie referencia              R09 ENT que nadie usa
 */

const fs = require('fs');
const path = require('path');
const { parseFile, normalize, ID_RE } = require('./parser');
const { MESSAGES } = require('./messages');

const DIVISIONS = [
  { n: 1, file: '01-identification.md', prefixes: ['REQ', 'RN', 'SCN'] },
  { n: 2, file: '02-environment.md', prefixes: ['NFR', 'RES'] },
  { n: 3, file: '03-data.md', prefixes: ['ENT', 'API'] },
  { n: 4, file: '04-procedure.md', prefixes: ['AGT'] },
];
const CHANGES = { n: 5, dir: 'changes', prefixes: ['CHG'] };

/** Nombres aceptados para cada campo (normalizados: minúsculas y sin tildes). */
const FIELD_ALIASES = {
  covers: ['cubre', 'covers'],
  uses: ['usa', 'uses'],
  verification: ['verificacion', 'verification'],
  role: ['rol', 'role'],
  can: ['puede', 'can'],
  cannot: ['no puede', 'cannot'],
  owner: ['responsable humano', 'human owner'],
  status: ['estado', 'status'],
  affected: ['divisiones afectadas', 'affected divisions'],
};
const SECTION_ALIASES = { methodology: ['metodologia', 'methodology'] };
const GHERKIN_START = /^\s*(dado|given)\b/im;
const GHERKIN_END = /^\s*(entonces|then)\b/im;

function getField(fields, key) {
  for (const alias of FIELD_ALIASES[key]) if (fields[alias]) return fields[alias];
  return null;
}

function hasValue(field) {
  return Boolean(field && field.value && !/\[\[\s*(pendiente|todo)\s*:/i.test(field.value));
}

function idsIn(value, prefix) {
  return [...String(value || '').matchAll(ID_RE)].map((m) => m[0]).filter((id) => !prefix || id.startsWith(prefix + '-'));
}

function detectLang(specDir) {
  const f = path.join(specDir, DIVISIONS[0].file);
  if (!fs.existsSync(f)) return 'es';
  const text = fs.readFileSync(f, 'utf8');
  if (/Requerimientos|Qué necesita|Que necesita/.test(text)) return 'es';
  if (/Requirements|What the client needs/.test(text)) return 'en';
  return 'es';
}

function divisionFor(prefix) {
  return [...DIVISIONS, CHANGES].find((d) => d.prefixes.includes(prefix));
}

/**
 * Valida una carpeta de especificación.
 * @param {string} specDir
 * @param {{lang?: 'es'|'en'}} [opts]
 * @returns {{ok, lang, specDir, errors, warnings, divisions}}
 */
function validate(specDir, opts = {}) {
  const lang = opts.lang || detectLang(specDir);
  const M = MESSAGES[lang] || MESSAGES.es;
  const R = M.rules;
  const errors = [];
  const warnings = [];
  const rel = (f) => path.relative(specDir, f) || f;
  const err = (rule, file, line, id, message) => errors.push({ rule, file: rel(file), line, id, message });
  const warn = (rule, file, line, id, message) => warnings.push({ rule, file: rel(file), line, id, message });

  if (!fs.existsSync(specDir) || !fs.statSync(specDir).isDirectory()) {
    err('R01', specDir, 0, null, M.missingDir(specDir));
    return { ok: false, lang, specDir, errors, warnings, divisions: [] };
  }

  // 1. Leer las cuatro divisiones y los cambios.
  const parsed = []; // {division, doc}
  const divisions = [];
  for (const d of DIVISIONS) {
    const file = path.join(specDir, d.file);
    if (!fs.existsSync(file)) {
      err('R01', file, 0, null, R.R01(d.file));
      divisions.push({ n: d.n, name: M.division(d.n), file: d.file, exists: false, counts: {}, pending: 0 });
      continue;
    }
    const doc = parseFile(file);
    parsed.push({ division: d, doc });
    divisions.push({ n: d.n, name: M.division(d.n), file: d.file, exists: true, counts: countBy(doc.items), pending: doc.pending.length });
  }
  const changesDir = path.join(specDir, CHANGES.dir);
  if (fs.existsSync(changesDir)) {
    const files = fs.readdirSync(changesDir)
      .filter((f) => f.endsWith('.md') && !f.startsWith('_') && f.toLowerCase() !== 'readme.md')
      .sort();
    let counts = {};
    let pending = 0;
    for (const f of files) {
      const doc = parseFile(path.join(changesDir, f));
      parsed.push({ division: CHANGES, doc });
      counts = mergeCounts(counts, countBy(doc.items));
      pending += doc.pending.length;
    }
    if (files.length) divisions.push({ n: 5, name: M.changes, file: CHANGES.dir + '/', exists: true, counts, pending });
  }

  // 2. Índice de declaraciones.
  const declared = new Map(); // id -> {item, doc, division}
  for (const { division, doc } of parsed) {
    for (const p of doc.pending) err('R02', doc.file, p.line, null, R.R02(p.text));
    for (const item of doc.items) {
      const prev = declared.get(item.id);
      if (prev) {
        err('R03', doc.file, item.line, item.id, R.R03(item.id, `${rel(prev.doc.file)}:${prev.item.line}`));
        continue;
      }
      declared.set(item.id, { item, doc, division });
      const home = divisionFor(item.prefix);
      if (home && home !== division) {
        const where = home.file || home.dir + '/';
        err('R14', doc.file, item.line, item.id, R.R14(item.id, where));
      }
    }
  }

  // 3. Referencias.
  const usedBy = new Map(); // id -> Set(from)
  for (const { doc } of parsed) {
    for (const ref of doc.refs) {
      if (ref.from === ref.id) continue;
      if (!usedBy.has(ref.id)) usedBy.set(ref.id, new Set());
      usedBy.get(ref.id).add(ref.from || '(texto)');
    }
    const reported = new Set();
    for (const ref of doc.refs) {
      if (declared.has(ref.id)) continue;
      const key = `${ref.id}@${ref.line}`;
      if (reported.has(key)) continue;
      reported.add(key);
      err('R04', doc.file, ref.line, ref.id, R.R04(ref.id));
    }
  }

  const items = [...declared.values()];
  const byPrefix = (p) => items.filter((e) => e.item.prefix === p);

  // 4. Reglas por tipo de elemento.
  const coveredReqs = new Set();
  for (const { item, doc } of byPrefix('SCN')) {
    const covers = getField(item.fields, 'covers');
    const reqs = hasValue(covers) ? idsIn(covers.value, 'REQ') : [];
    if (!reqs.length) err('R06', doc.file, item.line, item.id, R.R06a(item.id));
    reqs.forEach((r) => coveredReqs.add(r));
    const body = item.body.map((b) => b.text).join('\n');
    if (!GHERKIN_START.test(body) || !GHERKIN_END.test(body)) err('R06', doc.file, item.line, item.id, R.R06b(item.id));
  }

  for (const { item, doc } of byPrefix('REQ')) {
    if (!coveredReqs.has(item.id)) err('R05', doc.file, item.line, item.id, R.R05(item.id));
  }

  for (const { item, doc } of byPrefix('RN')) {
    const users = [...(usedBy.get(item.id) || [])].filter((u) => /^(REQ|SCN|API|CHG)-/.test(u));
    if (!users.length) warn('R07', doc.file, item.line, item.id, R.R07(item.id));
  }

  for (const { item, doc } of byPrefix('NFR')) {
    if (!hasValue(getField(item.fields, 'verification'))) err('R08', doc.file, item.line, item.id, R.R08(item.id));
  }

  for (const { item, doc } of byPrefix('ENT')) {
    const users = [...(usedBy.get(item.id) || [])].filter((u) => u !== item.id);
    if (!users.length) warn('R09', doc.file, item.line, item.id, R.R09(item.id));
  }

  for (const { item, doc } of byPrefix('API')) {
    const covers = getField(item.fields, 'covers');
    if (!hasValue(covers) || !idsIn(covers.value, 'REQ').length) err('R10', doc.file, item.line, item.id, R.R10a(item.id));
    const uses = getField(item.fields, 'uses');
    if (!hasValue(uses) || !idsIn(uses.value, 'ENT').length) err('R10', doc.file, item.line, item.id, R.R10b(item.id));
  }

  // 5. PROCEDURE DIVISION: agentes y metodología.
  const d4 = parsed.find((p) => p.division.n === 4);
  if (d4) {
    const agents = byPrefix('AGT');
    if (!agents.length) err('R11', d4.doc.file, 1, null, R.R11a());
    for (const { item, doc } of agents) {
      for (const f of ['role', 'can', 'cannot', 'owner']) {
        if (!hasValue(getField(item.fields, f))) err('R11', doc.file, item.line, item.id, R.R11b(item.id, M.fieldNames[f]));
      }
    }
    const method = d4.doc.sections.find((s) => SECTION_ALIASES.methodology.includes(s.key));
    const filled = method && Object.values(method.fields).some((f) => hasValue(f));
    if (!filled) err('R12', d4.doc.file, method ? method.line : 1, null, R.R12());
  }

  // 6. Cambios.
  for (const { item, doc } of byPrefix('CHG')) {
    for (const f of ['status', 'affected']) {
      if (!hasValue(getField(item.fields, f))) err('R13', doc.file, item.line, item.id, R.R13(item.id, M.fieldNames[f]));
    }
  }

  const sortFn = (a, b) => a.file.localeCompare(b.file) || a.line - b.line;
  errors.sort(sortFn);
  warnings.sort(sortFn);
  return { ok: errors.length === 0, lang, specDir, errors, warnings, divisions };
}

function countBy(items) {
  const c = {};
  for (const i of items) c[i.prefix] = (c[i.prefix] || 0) + 1;
  return c;
}

function mergeCounts(a, b) {
  const c = { ...a };
  for (const [k, v] of Object.entries(b)) c[k] = (c[k] || 0) + v;
  return c;
}

/** Texto legible del resultado para la terminal. */
function format(result, { color = false } = {}) {
  const M = MESSAGES[result.lang] || MESSAGES.es;
  const paint = (code, s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
  const out = [];
  out.push(paint('1', M.title) + ' · ' + result.specDir);
  out.push('');
  for (const d of result.divisions) {
    const counts = Object.entries(d.counts).map(([k, v]) => `${v} ${k}`).join(' · ');
    const hasErr = result.errors.some((e) => e.file.startsWith(d.file));
    const mark = !d.exists ? paint('31', '✖') : hasErr ? paint('33', '!') : paint('32', '✔');
    const extra = !d.exists ? M.missing : [counts, d.pending ? M.pendingCount(d.pending) : ''].filter(Boolean).join(' · ');
    out.push(`  ${mark} ${d.name.padEnd(18)} ${extra}`);
  }
  out.push('');
  if (result.errors.length || result.warnings.length) {
    out.push(M.summary(result.errors.length, result.warnings.length));
    for (const e of result.errors) out.push(`  ${paint('31', 'E')} [${e.rule}] ${e.file}${e.line ? ':' + e.line : ''}  ${e.message}`);
    for (const w of result.warnings) out.push(`  ${paint('33', 'W')} [${w.rule}] ${w.file}${w.line ? ':' + w.line : ''}  ${w.message}`);
    out.push('');
  }
  out.push(result.ok ? paint('32;1', M.gateOpen) : paint('31;1', M.gateClosed));
  return out.join('\n');
}

module.exports = { validate, format, DIVISIONS };
