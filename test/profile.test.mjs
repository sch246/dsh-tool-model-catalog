import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, symlinkSync, writeFileSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'

const packageName = JSON.parse(readFileSync(path.resolve('packages/dsh-tool-model-catalog/package.json'), 'utf8')).name

function run(t, bundles = [], residual = false) {
  const root = mkdtempSync(path.join(tmpdir(), 'dsh-tool-model-catalog-profile-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const checkout = path.join(root, 'host'); const home = path.join(root, 'home')
  const profile = path.join(home, 'profiles/web'); const pkg = path.resolve('packages/dsh-tool-model-catalog')
  mkdirSync(path.join(checkout, 'packages', 'x'), { recursive: true }); mkdirSync(profile, { recursive: true }); mkdirSync(path.join(checkout, 'apps/cli/lib'), { recursive: true })
  writeFileSync(path.join(checkout, 'apps/cli/lib/bin.js'), '')
  writeFileSync(path.join(profile, 'package.json'), JSON.stringify({ dsh: { profile: { bundles } } }))
  if (residual) { mkdirSync(path.join(profile, 'node_modules/@dsh-external'), { recursive: true }); symlinkSync(pkg, path.join(profile, 'node_modules/@dsh-external/dsh-tool-model-catalog'), 'dir') }
  return spawnSync(process.execPath, ['scripts/profile.mjs', 'remove', '--remove'], { cwd: path.resolve('.'), encoding: 'utf8', env: { ...process.env, DSH_CHECKOUT: checkout, DSH_HOME: home, DSH_PROFILE: 'web' } })
}

test('remove accepts a resolvable residual entry and reports a warning', t => {
  const result = run(t, [], true)
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /"status": "missing"/)
  assert.match(result.stdout, /"residualEntry": true/)
})

test('remove rejects a stale Bundle', t => {
  const result = run(t, [packageName])
  assert.equal(result.status, 1)
  assert.match(result.stderr, /inconsistent dependency, lockfile, resolution or Bundle state/)
})
