// Makes src/content/docs/environment.md from the server's own list of environment variables.
// The server prints that list itself (`alphareign --env-help`), so run this after the settings
// change. It asks the program built in ../server; another program, or a file with the list,
// can be named:  npm run sync-env [path/to/alphareign | path/to/list.md]
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const built = ['release', 'debug']
  .map((kind) => fileURLToPath(new URL(`../../server/target/${kind}/alphareign`, import.meta.url)))
  .filter((file) => fs.existsSync(file))
  // The one that was built last has the newest list.
  .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)
const source = process.argv[2] ?? built[0]
if (!source) {
  console.error('Build the server first (make build in ../server), or name the program or a file with its list.')
  process.exit(1)
}
const text = source.endsWith('.md') ? fs.readFileSync(source, 'utf8') : execFileSync(source, ['--env-help'], { encoding: 'utf8' })

// The server lists a group once for each place its settings are declared; join groups of one name.
const groups = new Map()
let current = null
for (const line of text.split('\n')) {
  const heading = line.match(/^## (.+)$/)
  if (heading) {
    current = heading[1]
    if (!groups.has(current)) groups.set(current, [])
    continue
  }
  if (current && line.startsWith('| `')) groups.get(current).push(line)
}

const out = [
  '---',
  'title: Environment variables',
  'description: Every variable AlphaReign reads when it starts, with its kind, default and meaning.',
  '---',
  '',
  'AlphaReign reads these when it starts. A variable that is set goes before what is saved in the app, and the app then shows that setting as fixed. To see the list of the version you run:',
  '',
  '```sh',
  'alphareign --env-help',
  '```',
  '',
  '## How the names work',
  '',
  '- The name of a setting\'s variable is `AR_`, then the setting\'s key in capitals with `_` for the dots: `jit.keep_ahead` is `AR_JIT_KEEP_AHEAD`.',
  '- **Secrets from a file:** add `_FILE` to the name and give the path of a file that holds the value, as Docker secrets do. `AR_METADATA_TMDB_API_KEY_FILE=/run/secrets/tmdb_api_key`.',
  '- **True or false** is written `true`, `1`, `yes` or `on`, and `false`, `0`, `no` or `off`.',
  '- A value AlphaReign cannot use stops it from starting, with a message that names the variable.',
  '- The same settings can be given in a file: see [Start-up and config file](/docs/configuration/).',
  '',
]
for (const [name, rows] of groups) {
  out.push(`## ${name}`, '')
  if (name === 'Start-up') {
    out.push('These are read before the database opens. Each also has a command-line flag: see [Start-up and config file](/docs/configuration/).', '')
    out.push('| Variable | What it is |', '| --- | --- |')
  } else {
    out.push('| Variable | Kind | Default | What it is |', '| --- | --- | --- | --- |')
  }
  out.push(...rows, '')
}
fs.writeFileSync(new URL('../src/content/docs/environment.md', import.meta.url), out.join('\n'))
console.log(`environment.md: ${[...groups.values()].flat().length} variables in ${groups.size} groups`)
