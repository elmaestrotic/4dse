'use strict';

/**
 * Parser del formato 4D-SE.
 *
 * Una especificación es Markdown con tres convenciones:
 *   - Declaración de un elemento:  "### REQ-001 — Título"   (niveles #, ## o ###)
 *   - Campo de un elemento:        "- **Cubre:** REQ-001, REQ-002"
 *   - Pendiente sin resolver:      "[[pendiente: ...]]" o "[[todo: ...]]"
 *
 * Cualquier ID que aparezca fuera de su propio encabezado cuenta como referencia.
 */

const fs = require('fs');

const NUMBERED = ['REQ', 'RN', 'SCN', 'NFR', 'RES', 'API', 'CHG'];
const NAMED = ['ENT', 'AGT'];
const PREFIXES = [...NUMBERED, ...NAMED];

const ID_SRC =
  `(?:(?:${NUMBERED.join('|')})-\\d{3,}|(?:${NAMED.join('|')})-[A-Za-z][A-Za-z0-9_]*)`;

const ID_RE = new RegExp(`\\b${ID_SRC}\\b`, 'g');
const DECL_RE = new RegExp(`^(#{1,3})\\s+(${ID_SRC})\\b(.*)$`);
const HEADING_RE = /^(#{1,6})\s+(.+?)\s*#*\s*$/;
const FIELD_RE = /^\s*[-*]\s+\*\*(.+?):\*\*\s*(.*)$/;
const PENDING_RE = /\[\[\s*(pendiente|todo)\s*:/i;
const FENCE_RE = /^\s*(```|~~~)/;

/** Minúsculas, sin tildes ni espacios extra: "Verificación" -> "verificacion". */
function normalize(s) {
  return String(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function prefixOf(id) {
  return id.split('-')[0];
}

/**
 * Lee y analiza un archivo de especificación.
 * @returns {{file, items, sections, refs, pending}}
 *   items:    elementos declarados {id, prefix, title, line, level, fields, body}
 *   sections: encabezados sin ID {title, key, line, level, fields}
 *   refs:     referencias {id, line, from} (from = ID del elemento que la contiene o null)
 *   pending:  pendientes {line, text}
 */
function parseFile(file) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);

  const items = [];
  const sections = [];
  const refs = [];
  const pending = [];

  let item = null;
  let section = null;
  let inFence = false;

  lines.forEach((raw, i) => {
    const line = i + 1;

    if (PENDING_RE.test(raw) && !/^\s*>/.test(raw)) pending.push({ line, text: raw.trim() });

    if (FENCE_RE.test(raw)) {
      inFence = !inFence;
    } else if (!inFence) {
      const decl = raw.match(DECL_RE);
      if (decl) {
        const level = decl[1].length;
        item = {
          id: decl[2],
          prefix: prefixOf(decl[2]),
          title: decl[3].replace(/^\s*[—–:-]\s*/, '').trim(),
          line,
          level,
          fields: {},
          body: [],
        };
        items.push(item);
        // Referencias en el título (p. ej. "### SCN-001 — Valida REQ-002") cuentan.
        for (const m of decl[3].replace(/\[\[[^\]]*\]\]/g, '').matchAll(ID_RE)) refs.push({ id: m[0], line, from: item.id });
        return;
      }

      const heading = raw.match(HEADING_RE);
      if (heading) {
        const level = heading[1].length;
        if (item && level <= item.level) item = null;
        section = { title: heading[2], key: normalize(heading[2]), line, level, fields: {} };
        sections.push(section);
        return;
      }

      const field = raw.match(FIELD_RE);
      if (field) {
        const key = normalize(field[1]);
        const value = field[2].trim();
        if (item) item.fields[key] = { value, line };
        else if (section) section.fields[key] = { value, line };
      }
    }

    if (item) item.body.push({ line, text: raw });
    // Las citas (">") son guía y los pendientes ("[[...]]") son ejemplos: no cuentan como referencias.
    if (!/^\s*>/.test(raw)) {
      const scan = raw.replace(/\[\[[^\]]*\]\]/g, '');
      for (const m of scan.matchAll(ID_RE)) refs.push({ id: m[0], line, from: item ? item.id : null });
    }
  });

  return { file, items, sections, refs, pending };
}

module.exports = { parseFile, normalize, prefixOf, PREFIXES, ID_RE, PENDING_RE };
