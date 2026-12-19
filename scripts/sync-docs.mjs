#!/usr/bin/env node
/**
 * Copy canonical user-facing markdown from Fenpod source repo into this site repo before build/dev.
 *
 * Default OSS root: ../Fenpod source repo (sibling under windows-vm-harness/).
 * Override: FENPOD_SRC_ROOT=/path/to/Fenpod source repo
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const siteRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const ossRoot = process.env.FENPOD_SRC_ROOT
  ? path.resolve(process.env.FENPOD_SRC_ROOT)
  : path.resolve(siteRoot, '..', 'fenpod')

/** User documentation only — see README.md */
const copies = [
  ['docs/onboarding.md', 'onboarding.md'],
  ['docs/cli-reference.md', 'cli-reference.md', { optional: true }],
  ['docs/catalog.md', 'catalog.md'],
  ['docs/windows-iso.md', 'windows-iso.md'],
  ['docs/e2e-local.md', 'e2e-local.md'],
  ['docs/editions.md', 'editions.md'],
  ['docs/architecture/editions.md', 'architecture/editions.md'],
  ['docs/architecture/generic-projects.md', 'architecture/generic-projects.md'],
  ['docs/architecture/remote-managed-host.md', 'architecture/remote-managed-host.md'],
  ['docs/architecture/RISK_REGISTER.md', 'architecture/RISK_REGISTER.md'],
  ['packaging/README.md', 'install.md'],
  ['docs/licenses.md', 'licenses.md'],
]

const imageManifestSrc = path.join(
  ossRoot,
  'packages/windows-vm/image-manifest.json',
)
const imageManifestDest = path.join(siteRoot, 'public/image-manifest.json')
const catalogSrc = path.join(
  ossRoot,
  'packages/windows-vm/fenpod-catalog.json',
)
const catalogDest = path.join(siteRoot, 'public/fenpod-catalog.json')
const catalogSigSrc = catalogSrc + '.sig'
const catalogSigDest = catalogDest + '.sig'
const imageManifestSigSrc = imageManifestSrc + '.sig'
const imageManifestSigDest = imageManifestDest + '.sig'
// The installer entry point, so the install command can be https://fenpod.com/install.sh
const installScriptSrc = path.join(ossRoot, 'install.sh')
const installScriptDest = path.join(siteRoot, 'public/install.sh')

const stalePaths = [
  'branding.md',
  'releasing.md',
  path.join('architecture', 'index.md'),
  path.join('architecture', 'risk-register.md'),
  path.join('architecture', 'adr', '0001-provisioning-iso-ownership.md'),
]

if (!fs.existsSync(ossRoot)) {
  console.error(
    `sync-docs: Fenpod sources not found at ${ossRoot}\n` +
      '  Expected sibling checkout, or set FENPOD_SRC_ROOT.',
  )
  process.exit(1)
}

for (const rel of stalePaths) {
  const p = path.join(siteRoot, rel)
  if (fs.existsSync(p)) {
    fs.rmSync(p, { force: true })
    console.log(`sync-docs: removed stale ${rel}`)
  }
}
const archDir = path.join(siteRoot, 'architecture')
if (fs.existsSync(archDir)) {
  fs.rmSync(archDir, { recursive: true, force: true })
  console.log('sync-docs: removed stale architecture/')
}

const repoPackaging =
  'https://github.com/fenpod/fenpod/blob/main/packaging'
const archBlob =
  'https://github.com/fenpod/fenpod/blob/main/docs/architecture'

function rewriteInstallLinks(text) {
  return text
    .replaceAll('../docs/architecture/editions.md', './architecture/editions.md')
    .replaceAll('../docs/editions.md', './editions.md')
    .replaceAll('../docs/licenses.md', './licenses.md')
    .replaceAll(
      '../docs/architecture/python-host-deprecation.md',
      `${archBlob}/python-host-deprecation.md`,
    )
    // VitePress cannot resolve sibling packaging scripts; point at GitHub.
    .replaceAll('](./install-pro.sh)', `](${repoPackaging}/install-pro.sh)`)
    .replaceAll('](install-pro.sh)', `](${repoPackaging}/install-pro.sh)`)
}

/** Docs that live only in the OSS tree — point site readers at GitHub. */
function rewriteUnpublishedArchLinks(text) {
  return text
    .replaceAll(
      '(fenpod-guest-automation-agent-design.md)',
      `(${archBlob}/fenpod-guest-automation-agent-design.md)`,
    )
    .replaceAll(
      '(./fenpod-guest-automation-agent-design.md)',
      `(${archBlob}/fenpod-guest-automation-agent-design.md)`,
    )
    .replaceAll('../../packaging/install-pro.sh', `${repoPackaging}/install-pro.sh`)
}

for (const [srcRel, destRel, opts] of copies) {
  const src = path.join(ossRoot, srcRel)
  const dest = path.join(siteRoot, destRel)
  if (!fs.existsSync(src)) {
    if (opts?.optional) {
      console.warn(`sync-docs: ${srcRel} not in the Fenpod sources yet; writing a placeholder`)
      fs.writeFileSync(dest, '# CLI reference\n\nRun `fenpod help` for the grouped list of commands, and `fenpod <command> --help` for details.\n')
      continue
    }
    console.error(`sync-docs: missing ${src}`)
    process.exit(1)
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  let body = fs.readFileSync(src, 'utf8')
  if (destRel === 'install.md') {
    body = rewriteInstallLinks(body)
  }
  body = rewriteUnpublishedArchLinks(body)
  if (destRel === 'licenses.md') {
    body = body.replace(
      /\[`packages\/sumex-ref-env\/docs\/licensing\.md`\]\(\.\.\/packages\/sumex-ref-env\/docs\/licensing\.md\)/g,
      'Fenpod Pro pack docs (private overlay)',
    )
  }
  fs.writeFileSync(dest, body)
  console.log(`sync-docs: ${srcRel} → ${destRel}`)
}

if (fs.existsSync(imageManifestSrc)) {
  fs.mkdirSync(path.dirname(imageManifestDest), { recursive: true })
  fs.copyFileSync(imageManifestSrc, imageManifestDest)
  console.log('sync-docs: image-manifest.json → public/')
} else {
  console.warn(`sync-docs: skip image manifest (missing ${imageManifestSrc})`)
}

if (fs.existsSync(catalogSrc)) {
  fs.mkdirSync(path.dirname(catalogDest), { recursive: true })
  fs.copyFileSync(catalogSrc, catalogDest)
  console.log('sync-docs: fenpod-catalog.json → public/')
} else {
  console.warn(`sync-docs: skip Fenpod catalog (missing ${catalogSrc})`)
}

// `fenpod update` only accepts the image manifest with a valid signature.
if (fs.existsSync(imageManifestSigSrc)) {
  fs.copyFileSync(imageManifestSigSrc, imageManifestSigDest)
  console.log('sync-docs: image-manifest.json.sig → public/')
} else if (fs.existsSync(imageManifestSrc)) {
  // Publishing the manifest without its signature makes every `fenpod update`
  // fail ("signature check failed"): stop the build instead.
  fs.rmSync(imageManifestSigDest, { force: true })
  console.error(
    `sync-docs: ${imageManifestSrc} is published but its signature ${imageManifestSigSrc} is missing`,
  )
  process.exit(1)
} else {
  fs.rmSync(imageManifestSigDest, { force: true })
}

if (fs.existsSync(installScriptSrc)) {
  fs.mkdirSync(path.dirname(installScriptDest), { recursive: true })
  fs.copyFileSync(installScriptSrc, installScriptDest)
  console.log('sync-docs: install.sh → public/')
} else {
  console.error(`sync-docs: missing ${installScriptSrc}`)
  process.exit(1)
}

if (fs.existsSync(catalogSigSrc)) {
  fs.mkdirSync(path.dirname(catalogSigDest), { recursive: true })
  fs.copyFileSync(catalogSigSrc, catalogSigDest)
  console.log('sync-docs: fenpod-catalog.json.sig → public/')
} else {
  console.warn(`sync-docs: skip catalog signature (missing ${catalogSigSrc})`)
}
