# Fenpod website

[VitePress](https://vitepress.dev/) site for **Fenpod**, published at **https://fenpod.com** (GitHub Pages, custom domain via `public/CNAME`).

Product pages (home, tour, why, comparison, case study, pricing, share) live here. User docs and the catalog are copied from the Fenpod source repo by `npm run sync-docs` before `dev` or `build`.

```text
<workspace>/
  fenpod/        # Community sources (github.com/fenpod/fenpod)
  fenpod-site/   # this repo
```

Set `FENPOD_SRC_ROOT` to point at the Fenpod checkout if it isn't a sibling.

```bash
npm ci
npm run dev      # http://localhost:5173/
npm run build
```

Pro offer settings: `site-offer.json`, overridable at build time with `FENPOD_PRO_*` (CI reads repository variables, see `.github/workflows/deploy.yml`).
