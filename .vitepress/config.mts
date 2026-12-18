import { defineConfig } from 'vitepress'
import offerFile from '../site-offer.json'

/** Pro offer: site-offer.json, overridable with FENPOD_PRO_* env vars at build time. */
// Empty env values count as unset, so unset CI variables keep site-offer.json values.
const env = (k: string, d: string | number) => (process.env[k]?.trim() || String(d)).trim()
const offer = {
  seller: env('FENPOD_PRO_SELLER', offerFile.seller),
  price: env('FENPOD_PRO_PRICE', offerFile.price),
  pricePeriod: env('FENPOD_PRO_PRICE_PERIOD', offerFile.pricePeriod),
  trialDays: Number(env('FENPOD_PRO_TRIAL_DAYS', offerFile.trialDays)) || 0,
  checkoutUrl: env('FENPOD_PRO_CHECKOUT_URL', offerFile.checkoutUrl),
  contactEmail: env('FENPOD_PRO_CONTACT_EMAIL', offerFile.contactEmail),
  proInstallScriptUrl: env('FENPOD_PRO_INSTALL_SCRIPT_URL', offerFile.proInstallScriptUrl),
}

const repo = 'https://github.com/fenpod/fenpod'
const pagesBase = 'https://fenpod.com'

/** Served at the root of the custom domain fenpod.com; VITEPRESS_BASE overrides (e.g. a project-site preview). */
function vitepressBase(): string {
  const raw = process.env.VITEPRESS_BASE?.trim()
  if (raw === '/') {
    return '/'
  }
  if (raw) {
    return raw.endsWith('/') ? raw : `${raw}/`
  }
  return '/'
}

const base = vitepressBase()

export default defineConfig({
  title: 'Fenpod',
  description:
    'Fenpod — Community and Pro. Disposable Windows VMs on macOS and Linux. Start free; upgrade when host cache, guest toolchains, and fail-closed provisioning matter.',
  base,
  cleanUrls: true,
  appearance: 'dark',
  srcExclude: ['README.md', 'scripts/**', '_upstream/**'],
  themeConfig: {
    logo: { src: 'fenpod-icon.svg', alt: 'Fenpod', width: 34, height: 34 },
    siteTitle: 'Fenpod',
    nav: [
      { text: 'Tour', link: '/tour' },
      { text: 'Why Fenpod', link: '/why' },
      { text: 'Case study', link: '/case-study-legacy-port' },
      { text: 'Pricing', link: '/pricing' },
      { text: 'Docs', link: '/onboarding' },
      { text: 'GitHub', link: repo },
    ],
    sidebar: {
      '/': [
        {
          text: 'Start',
          items: [
            { text: 'Install', link: '/install' },
            { text: 'Getting started', link: '/onboarding' },
            { text: 'Windows ISO', link: '/windows-iso' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'CLI reference', link: '/cli-reference' },
            { text: 'Catalog', link: '/catalog' },
            { text: 'Editions', link: '/editions' },
            { text: 'Licenses', link: '/licenses' },
            { text: 'Local VM e2e testing', link: '/e2e-local' },
          ],
        },
        {
          text: 'Architecture',
          items: [
            { text: 'Editions (extension model)', link: '/architecture/editions' },
            { text: 'Generic projects', link: '/architecture/generic-projects' },
            { text: 'Remote managed hosts', link: '/architecture/remote-managed-host' },
            { text: 'Risk register', link: '/architecture/RISK_REGISTER' },
          ],
        },
      ],
    },
    offer,
    socialLinks: [
      { icon: 'github', link: repo },
    ],
    footer: {
      message: [
        'Community: Apache-2.0',
        `Pro: proprietary EULA, sold by ${offer.seller}`,
        offer.trialDays ? `<a href="${base}pricing">Try Pro free for ${offer.trialDays} days</a>` : '',
        offer.contactEmail ? `Contact: <a href="mailto:${offer.contactEmail}">${offer.contactEmail}</a>` : '',
      ].filter(Boolean).join(' · '),
      copyright: 'Copyright © 2026 Inoyu',
    },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}fenpod-icon.svg` }],
    ['link', { rel: 'canonical', href: pagesBase }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
      },
    ],
  ],
})
