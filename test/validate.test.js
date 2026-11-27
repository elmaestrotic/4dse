'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { validate } = require('../cli/lib/validate');
const { init } = require('../cli/lib/init');

const ROOT = path.join(__dirname, '..');
const EXAMPLE = path.join(ROOT, 'examples', 'springboot-react', 'spec');

/** Copia el ejemplo a una carpeta temporal y aplica un cambio a un archivo. */
function mutated(file, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), '4dse-'));
  fs.cpSync(EXAMPLE, dir, { recursive: true });
  const target = path.join(dir, file);
  fs.writeFileSync(target, fn(fs.readFileSync(target, 'utf8')));
  return dir;
}

const rules = (r) => r.errors.map((e) => e.rule);

test('el ejemplo completo abre la compuerta', () => {
  const r = validate(EXAMPLE);
  assert.equal(r.ok, true, JSON.stringify(r.errors, null, 2));
  assert.equal(r.lang, 'es');
  assert.deepEqual(r.warnings, []);
});

test('las plantillas sin llenar cierran la compuerta por pendientes', () => {
  for (const lang of ['es', 'en']) {
    const r = validate(path.join(ROOT, 'templates', lang));
    assert.equal(r.ok, false);
    assert.equal(r.lang, lang);
    assert.ok(rules(r).includes('R02'));
    assert.ok(!rules(r).includes('R04'), 'las plantillas no deben tener referencias rotas');
  }
});

test('R01: carpeta o división faltante', () => {
  assert.deepEqual(rules(validate('/no/existe')), ['R01']);
  const dir = mutated('03-data.md', (t) => t);
  fs.rmSync(path.join(dir, '03-data.md'));
  assert.ok(rules(validate(dir)).includes('R01'));
});

test('R05: requerimiento sin escenario', () => {
  const dir = mutated('01-identification.md', (t) => t.replace('- **Cubre:** REQ-002, REQ-003', '- **Cubre:** REQ-003'));
  const r = validate(dir);
  assert.ok(r.errors.some((e) => e.rule === 'R05' && e.id === 'REQ-002'));
});

test('R04: referencia a una entidad no declarada', () => {
  const dir = mutated('03-data.md', (t) => t.replace('- **Usa:** ENT-Asistencia\n', '- **Usa:** ENT-Justificacion\n'));
  const r = validate(dir);
  assert.ok(r.errors.some((e) => e.rule === 'R04' && e.id === 'ENT-Justificacion'));
});

test('R06: escenario sin gherkin', () => {
  const dir = mutated('01-identification.md', (t) => t.replace(/### SCN-005[\s\S]*$/, '### SCN-005 — Sin pasos\n\n- **Cubre:** REQ-003\n'));
  assert.ok(validate(dir).errors.some((e) => e.rule === 'R06' && e.id === 'SCN-005'));
});

test('R08: requisito no funcional sin verificación', () => {
  const dir = mutated('02-environment.md', (t) => t.replace(/- \*\*Verificación:\*\* Prueba de carga.*\n/, ''));
  assert.ok(validate(dir).errors.some((e) => e.rule === 'R08' && e.id === 'NFR-001'));
});

test('R10: contrato sin entidades', () => {
  const dir = mutated('03-data.md', (t) => t.replace('- **Usa:** ENT-Estudiante, ENT-Asistencia', '- **Usa:** ninguna'));
  assert.ok(validate(dir).errors.some((e) => e.rule === 'R10' && e.id === 'API-003'));
});

test('R11: agente sin responsable humano', () => {
  const dir = mutated('04-procedure.md', (t) => t.replace('- **Responsable humano:** Coordinador de calidad.', ''));
  assert.ok(validate(dir).errors.some((e) => e.rule === 'R11' && e.id === 'AGT-qa'));
});

test('R12: PROCEDURE sin metodología', () => {
  const dir = mutated('04-procedure.md', (t) => t.replace(/## Metodología[\s\S]*?## Agentes/, '## Agentes'));
  assert.ok(rules(validate(dir)).includes('R12'));
});

test('R03 y R14: ID duplicado y en la división equivocada', () => {
  const dir = mutated('02-environment.md', (t) => t + '\n### REQ-001 — Duplicado\n\n- **Descripción:** x\n');
  const r = rules(validate(dir));
  assert.ok(r.includes('R03'));
  const dir2 = mutated('02-environment.md', (t) => t + '\n### REQ-099 — Fuera de lugar\n\n- **Descripción:** x\n');
  assert.ok(rules(validate(dir2)).includes('R14'));
});

test('R13: cambio sin estado', () => {
  const dir = mutated(path.join('changes', 'CHG-001-exportar-reporte.md'), (t) => t.replace('- **Estado:** propuesto\n', ''));
  assert.ok(validate(dir).errors.some((e) => e.rule === 'R13' && e.id === 'CHG-001'));
});

test('R09: entidad declarada que nadie usa es solo advertencia', () => {
  const dir = mutated('03-data.md', (t) => t.replace('## Contratos de API', '### ENT-Huerfana — Sin uso\n\n- **Descripción:** x\n\n## Contratos de API'));
  const r = validate(dir);
  assert.equal(r.ok, true);
  assert.ok(r.warnings.some((w) => w.rule === 'R09' && w.id === 'ENT-Huerfana'));
});

test('init crea la especificación y las integraciones sin sobrescribir', () => {
  for (const lang of ['es', 'en']) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), '4dse-init-'));
    const log = () => {};
    init({ target: dir, lang, claude: true, cursor: true, copilot: true, log });
    for (const f of ['spec/01-identification.md', 'spec/04-procedure.md', 'AGENTS.md', 'CLAUDE.md',
      '.cursor/rules/4dse.mdc', '.github/copilot-instructions.md']) {
      assert.ok(fs.existsSync(path.join(dir, f)), `${lang}: falta ${f}`);
    }
    assert.equal(fs.readdirSync(path.join(dir, '.claude', 'commands')).length, 3);
    assert.equal(validate(path.join(dir, 'spec')).ok, false);

    fs.writeFileSync(path.join(dir, 'AGENTS.md'), 'propio');
    init({ target: dir, lang, log });
    assert.equal(fs.readFileSync(path.join(dir, 'AGENTS.md'), 'utf8'), 'propio');
  }
});

test('init --dir reescribe las rutas en las instrucciones', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), '4dse-dir-'));
  init({ target: dir, lang: 'es', dir: 'docs/spec', claude: true, log: () => {} });
  assert.ok(fs.existsSync(path.join(dir, 'docs', 'spec', '01-identification.md')));
  const agents = fs.readFileSync(path.join(dir, 'AGENTS.md'), 'utf8');
  assert.ok(agents.includes('validate docs/spec'));
  assert.ok(!/(^|[^/])spec\/0/.test(agents.replace(/docs\/spec\//g, '')));
});
