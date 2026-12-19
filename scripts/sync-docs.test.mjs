// Run with: npm test   (node --test scripts/*.test.mjs)
// Runs sync-docs.mjs in a scratch copy of the site against a fake source tree.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const script = fileURLToPath(new URL('./sync-docs.mjs', import.meta.url))
const docs = [
  'docs/onboarding.md', 'docs/catalog.md', 'docs/windows-iso.md', 'docs/e2e-local.md',
  'docs/editions.md', 'docs/architecture/editions.md', 'docs/architecture/generic-projects.md',
  'docs/architecture/remote-managed-host.md', 'docs/architecture/RISK_REGISTER.md',
  'packaging/README.md', 'docs/licenses.md', 'install.sh',
]

function run(extraFiles) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sync-docs-'))
  const site = path.join(tmp, 'site')
  const src = path.join(tmp, 'src')
  fs.mkdirSync(path.join(site, 'scripts'), { recursive: true })
  fs.copyFileSync(script, path.join(site, 'scripts/sync-docs.mjs'))
  for (const f of [...docs, ...extraFiles]) {
    fs.mkdirSync(path.dirname(path.join(src, f)), { recursive: true })
    fs.writeFileSync(path.join(src, f), '# x\n')
  }
  const r = spawnSync(process.execPath, [path.join(site, 'scripts/sync-docs.mjs')], {
    env: { ...process.env, FENPOD_SRC_ROOT: src },
    encoding: 'utf8',
  })
  const sigPublished = fs.existsSync(path.join(site, 'public/image-manifest.json.sig'))
  fs.rmSync(tmp, { recursive: true, force: true })
  return { status: r.status, stderr: r.stderr, sigPublished }
}

const manifest = 'packages/windows-vm/image-manifest.json'
const cases = [
  { name: 'manifest and signature', files: [manifest, manifest + '.sig'], status: 0, sig: true },
  { name: 'manifest without signature', files: [manifest], status: 1, sig: false },
  { name: 'neither', files: [], status: 0, sig: false },
]
for (const c of cases) {
  test(c.name, () => {
    const r = run(c.files)
    assert.equal(r.status, c.status, r.stderr)
    assert.equal(r.sigPublished, c.sig)
  })
}
