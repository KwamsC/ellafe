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

run('pnpm', [
  'exec',
  'cross-env',
  'NODE_OPTIONS=--no-deprecation --max-old-space-size=8000',
  'next',
  'build',
  '--webpack',
])

// Workers Builds currently runs `pnpm run build`, then `wrangler versions upload`.
// The upload expects the OpenNext worker, which `next build` does not create.
if (process.env.WORKERS_CI === '1') {
  run('pnpm', ['exec', 'opennextjs-cloudflare', 'build', '--skipNextBuild'])
}
