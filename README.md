# VNC Worldwide website

A small static site in English (`/`), French (`/fr`) and Dutch (`/nl`), with no dependencies.

- Change times, wording, contact details or social links: edit `content.mjs`.
- Build into `dist/`: `npm run build` (Node 20 or newer).
- Check the date logic: `npm test`.
- `static/map.svg` is drawn from OpenStreetMap data, so keep the credit in the footer. If the church moves, redraw it.

Vercel reads `vercel.json`, so importing the repository needs no extra settings.
Every push to the main branch then publishes the site.
