import { spawnSync } from 'node:child_process'

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    env: process.env,
  })

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

const workersCi = process.env.WORKERS_CI === '1'
const standaloneBuild = process.env.NEXT_PRIVATE_STANDALONE === 'true'

// Workers Builds runs `pnpm run build`, then `wrangler versions upload`.
// OpenNext has to own the Next build so it can emit the standalone output and
// `.open-next/worker.js`. OpenNext calls `pnpm build` again with
// NEXT_PRIVATE_STANDALONE=true, and that inner call only runs Next.
if (workersCi && !standaloneBuild) {
  run('pnpm', ['exec', 'opennextjs-cloudflare', 'build'])
  process.exit(0)
}

run('pnpm', [
  'exec',
  'cross-env',
  'NODE_OPTIONS=--no-deprecation --max-old-space-size=8000',
  'next',
  'build',
  '--webpack',
])
