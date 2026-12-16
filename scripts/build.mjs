// Build the CommonJS and ES module outputs, and mark each directory with its
// module type so Node reads the .js files in it correctly. Bundlers take
// `sideEffects` from the nearest package.json, so the marker repeats it.
import { execFileSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'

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
