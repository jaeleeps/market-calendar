// Build the CommonJS and ES module outputs, and mark each directory with its
// module type so Node reads the .js files in it correctly. Bundlers take
// `sideEffects` from the nearest package.json, so the marker repeats it.
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const tsc = (project) =>
  execFileSync('npx', ['tsc', '-p', project], { stdio: 'inherit' })

rmSync('dist', { recursive: true, force: true })
tsc('tsconfig.json')
tsc('tsconfig.esm.json')
const mark = (dir, type) =>
  writeFileSync(
    `dist/${dir}/package.json`,
    JSON.stringify({ type, sideEffects: false }, null, 2) + '\n',
  )
mark('cjs', 'commonjs')
mark('esm', 'module')

// Luxon is a peer dependency from 2.0, whose types have no DateTime<Valid>
// generic. A declaration that inferred one would not compile for those apps,
// so every DateTime the package declares must be written out plainly.
const generic = readdirSync('dist', { recursive: true })
  .filter((file) => file.endsWith('.d.ts'))
  .filter((file) => readFileSync(`dist/${file}`, 'utf8').includes('DateTime<'))
if (generic.length > 0) {
  console.error(
    'These declarations name DateTime<...>, which @types/luxon 2 lacks;',
    'annotate the source as DateTime:\n ',
    generic.join('\n  '),
  )
  process.exit(1)
}
