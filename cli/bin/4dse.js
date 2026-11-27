#!/usr/bin/env node
'use strict';

const path = require('path');
const { init } = require('../lib/init');
const { validate, format } = require('../lib/validate');
const pkg = require('../../package.json');

const HELP = `4D-SE · Four-Division Software Engineering  v${pkg.version}
Declarar antes de proceder · Declare before you proceed

Uso / Usage:
  4dse init [carpeta] [opciones]     Crea spec/ y AGENTS.md en el proyecto
      --lang es|en                   Idioma de las plantillas (por defecto: es)
      --dir <nombre>                 Carpeta de la especificación (por defecto: spec)
      --claude                       Agrega CLAUDE.md y comandos /declarar /validar /proceder
      --cursor                       Agrega la regla .cursor/rules/4dse.mdc
      --copilot                      Agrega .github/copilot-instructions.md
      --all                          Todas las integraciones
      --force                        Reemplaza archivos existentes

  4dse validate [carpeta] [opciones] Valida la especificación (por defecto: spec)
      --json                         Salida en JSON (para agentes y CI)
      --lang es|en                   Idioma de los mensajes (por defecto: se detecta)
      --strict                       Las advertencias también cierran la compuerta

  4dse --version | --help

Código de salida de validate: 0 = compuerta abierta, 1 = compuerta cerrada.
`;

function parseArgs(argv) {
  const args = { _: [], flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const [k, v] = a.slice(2).split('=');
      if (v !== undefined) args.flags[k] = v;
      else if (['lang', 'dir'].includes(k)) args.flags[k] = argv[++i];
      else args.flags[k] = true;
    } else if (a === '-h') args.flags.help = true;
    else if (a === '-v') args.flags.version = true;
    else args._.push(a);
  }
  return args;
}

function main() {
  const { _, flags } = parseArgs(process.argv.slice(2));
  const cmd = _[0];

  if (flags.version) return console.log(pkg.version);
  if (flags.help || !cmd || cmd === 'help') return console.log(HELP);

  if (cmd === 'init') {
    const all = Boolean(flags.all);
    try {
      init({
        target: _[1] || '.',
        lang: flags.lang || 'es',
        dir: flags.dir || 'spec',
        claude: all || Boolean(flags.claude),
        cursor: all || Boolean(flags.cursor),
        copilot: all || Boolean(flags.copilot),
        force: Boolean(flags.force),
      });
    } catch (e) {
      console.error(e.message);
      process.exitCode = 2;
    }
    return;
  }

  if (cmd === 'validate') {
    const dir = path.resolve(_[1] || 'spec');
    const result = validate(dir, { lang: flags.lang });
    if (flags.strict && result.warnings.length) {
      result.errors.push(...result.warnings);
      result.warnings = [];
      result.ok = false;
    }
    result.specDir = path.relative(process.cwd(), dir) || '.';
    if (flags.json) console.log(JSON.stringify(result, null, 2));
    else console.log(format(result, { color: process.stdout.isTTY && !process.env.NO_COLOR }));
    process.exitCode = result.ok ? 0 : 1;
    return;
  }

  console.error(`Comando desconocido / Unknown command: ${cmd}\n`);
  console.log(HELP);
  process.exitCode = 2;
}

main();
