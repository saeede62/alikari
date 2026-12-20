# ALIKARI — working notes

Premium corporate site for an international import/export trading house.
Vite + React + Tailwind, no backend: inquiry forms prepare a pre-filled
WhatsApp / email message instead of posting to a server.

## Run it

```bash
docker compose -f docker-compose.base44.yml up -d --build
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/   # expect 200
docker compose -f docker-compose.base44.yml logs -f web          # vite dev server
```

The container runs `npm install` then `vite` on port 3000, with the repo bind-mounted,
so edits hot-reload. `node_modules` lives in a named volume (`web_node_modules`).

## Content and translations

- `src/i18n/locales/en.js` is the source of truth. **Every other locale mirrors its key
  tree exactly** (703 leaf keys each). Adding copy means adding it to `en.js` first; a
  missing key falls back to English at runtime, but keep the trees in sync.
- Catalog entries are data-driven: `src/data/catalog.js` holds slugs, images and layout
  spans; all visible text lives under `catalog.categories.<slug>` and
  `catalog.products.<id>` in the locale files.
- `src/i18n/languages.js` drives the selector, `dir` and `lang`. Layout uses Tailwind
  logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`) so RTL needs no overrides.
- Company details (phone, WhatsApp number, emails, address, socials) are in
  `src/data/company.js` — the single place to replace before launch.

## Imagery

`public/images` holds the photography. `cat-petroleum.jpg`, `cat-paraffin.jpg`,
`cat-cylinders.jpg`, `facility.jpg` and `sourcing.jpg` are crops/grades derived from the
other frames; replace them with real product photography when available.

## Gotchas

- The mobile drawer is rendered as a sibling of `<header>`, not inside it: the header's
  `backdrop-filter` would otherwise become the containing block for a `fixed` child and
  collapse it to zero height.
- The desktop nav starts at `xl` (1280px) — eight items plus the language selector and
  CTA do not fit at 1024px.
- `BASE44_PREVIEW_MODE === '1'` widens Vite's `allowedHosts` to the sandbox domain; with
  the flag unset the config keeps the default behaviour.
