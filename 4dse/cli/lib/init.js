'use strict';

/**
 * 4dse init: crea la especificación (spec/) y las instrucciones para agentes
 * en un proyecto nuevo o existente. Nunca sobrescribe archivos sin --force.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');

const TEXT = {
  es: {
    created: 'creado',
    skipped: 'ya existe, no se modificó (usa --force para reemplazar)',
    done: 'Listo. Siguientes pasos:',
    steps: (dir) => [
      `1. Completa las cuatro divisiones en ${dir}/ (reemplaza cada [[pendiente: ...]]).`,
      `2. Valida:  npx 4dse validate ${dir}`,
      '3. Con la compuerta ABIERTA, pon a trabajar a tus agentes (en Claude Code: /proceder).',
    ],
    badLang: (l) => `Idioma no soportado: ${l} (usa es o en)`,
  },
  en: {
    created: 'created',
    skipped: 'already exists, left unchanged (use --force to replace)',
    done: 'Done. Next steps:',
    steps: (dir) => [
      `1. Fill in the four divisions in ${dir}/ (replace every [[todo: ...]]).`,
      `2. Validate:  npx 4dse validate ${dir}`,
      '3. With the gate OPEN, put your agents to work (in Claude Code: /proceed).',
    ],
    badLang: (l) => `Unsupported language: ${l} (use es or en)`,
  },
};

function listFiles(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full, base));
    else out.push(path.relative(base, full));
  }
  return out.sort();
}

function copyFile(src, dest, force, log, T) {
  const shown = path.relative(process.cwd(), dest) || dest;
  if (fs.existsSync(dest) && !force) {
    log(`  · ${shown} — ${T.skipped}`);
    return false;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  log(`  + ${shown} — ${T.created}`);
  return true;
}

/**
 * @param {object} o
 * @param {string} o.target   carpeta del proyecto
 * @param {'es'|'en'} o.lang
 * @param {string} o.dir      carpeta de la especificación, relativa al proyecto (por defecto "spec")
 * @param {boolean} o.claude  instala CLAUDE.md y comandos de Claude Code
 * @param {boolean} o.cursor  instala la regla de Cursor
 * @param {boolean} o.copilot instala las instrucciones de GitHub Copilot
 * @param {boolean} o.force   reemplaza archivos existentes
 * @param {function} o.log
 */
function init(o) {
  const lang = o.lang || 'es';
  const T = TEXT[lang];
  if (!T) throw new Error(TEXT.es.badLang(lang));
  const log = o.log || console.log;
  const target = path.resolve(o.target || '.');
  const specDir = o.dir || 'spec';
  const tpl = path.join(ROOT, 'templates', lang);
  const integ = path.join(ROOT, 'integrations', lang);

  // 1. Especificación.
  for (const rel of listFiles(tpl)) {
    copyFile(path.join(tpl, rel), path.join(target, specDir, rel), o.force, log, T);
  }

  // 2. Instrucciones universales para agentes.
  copyFile(path.join(integ, 'AGENTS.md'), path.join(target, 'AGENTS.md'), o.force, log, T);

  // 3. Integraciones opcionales.
  if (o.claude) {
    copyFile(path.join(integ, 'CLAUDE.md'), path.join(target, 'CLAUDE.md'), o.force, log, T);
    const cmds = path.join(integ, 'claude', 'commands');
    for (const rel of listFiles(cmds)) {
      copyFile(path.join(cmds, rel), path.join(target, '.claude', 'commands', rel), o.force, log, T);
    }
  }
  if (o.cursor) {
    copyFile(path.join(integ, 'cursor', '4dse.mdc'), path.join(target, '.cursor', 'rules', '4dse.mdc'), o.force, log, T);
  }
  if (o.copilot) {
    copyFile(path.join(integ, 'copilot', 'copilot-instructions.md'), path.join(target, '.github', 'copilot-instructions.md'), o.force, log, T);
  }

  // Si se usa otra carpeta, las instrucciones deben apuntar a ella.
  if (specDir !== 'spec') {
    for (const f of ['AGENTS.md', 'CLAUDE.md', '.claude/commands', '.cursor/rules/4dse.mdc', '.github/copilot-instructions.md']) {
      const p = path.join(target, f);
      if (!fs.existsSync(p)) continue;
      const files = fs.statSync(p).isDirectory() ? listFiles(p).map((r) => path.join(p, r)) : [p];
      for (const file of files) {
        const text = fs.readFileSync(file, 'utf8');
        fs.writeFileSync(file, text.replace(/\bspec\//g, `${specDir}/`).replace(/validate spec\b/g, `validate ${specDir}`));
      }
    }
  }

  log('');
  log(T.done);
  for (const s of T.steps(specDir)) log('  ' + s);
}

module.exports = { init };
