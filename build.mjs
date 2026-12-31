// Writes the three language pages to dist/. No dependencies.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { address, contact, gatherings, languages, social } from './content.mjs';

// Vercel sets this to the custom domain once one is connected, so links follow the domain by themselves.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = host ? `https://${host}` : '';
const query = encodeURIComponent(`${address.street}, ${address.postcode} Gent, Belgium`);
const directions = `https://www.google.com/maps/dir/?api=1&amp;destination=${query}`;

export function formatTime(g, lang) {
  if (!g.end) return languages[lang].midnight;
  const [a, b] = [g.start, g.end].map((t) => {
    const [h, m] = t.split(':').map(Number);
    const mm = String(m).padStart(2, '0');
    if (lang === 'en') return { text: `${h % 12 || 12}${m ? `:${mm}` : ''}`, half: h < 12 ? ' AM' : ' PM' };
    return { text: `${h}${lang === 'fr' ? 'h' : 'u'}${m ? mm : ''}`, half: '' };
  });
  return `${a.text}${a.half === b.half ? '' : a.half} – ${b.text}${b.half}`;
}

const card = (g, lang) => {
  const t = languages[lang];
  return `
          <li${g.online ? '' : ' class="church"'}>
            <div>
              <p class="day">${g.lastOfMonth ? t.lastOfMonth : t.days[g.day]}</p>${g.lastOfMonth ? `
              <p class="date" data-last-weekday="${g.day}" data-night="${t.night}" hidden>${t.next} <span></span></p>` : ''}
            </div>
            <div>
              <h3>${t.names[g.id]}</h3>
              <p class="place">${t.places[g.id]}</p>
            </div>
            <p class="time">${formatTime(g, lang)}</p>
          </li>`;
};

// Search engines read these as the hours at the address, so only gatherings at church belong here.
export const churchHours = gatherings.filter((g) => !g.online).map((g) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: `https://schema.org/${languages.en.days[g.day]}`, opens: g.start, closes: g.end,
}));

export const sitemap = (base) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.values(languages).map((t) => `  <url><loc>${base}${t.path}</loc></url>`).join('\n')}
</urlset>
`;

export function page(lang) {
  const t = languages[lang];
  const ld = {
    '@context': 'https://schema.org', '@type': 'Church', name: 'VNC Worldwide',
    alternateName: 'Victory Christian Network of Churches',
    address: { '@type': 'PostalAddress', streetAddress: address.street, postalCode: address.postcode, addressLocality: 'Gent', addressCountry: 'BE' },
    email: contact.email,
    telephone: contact.phone,
    openingHoursSpecification: churchHours,
    sameAs: Object.values(social),
    ...(site && { url: site + t.path, logo: `${site}/logo.svg`, image: `${site}/share.png` }),
  };
  return `<!doctype html>
<html lang="${lang}" data-locale="${t.locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t.title}</title>
  <meta name="description" content="${t.description}">
  <meta property="og:title" content="VNC Worldwide">
  <meta property="og:description" content="${t.description}">
  <meta property="og:type" content="website">${site ? `
  <meta property="og:url" content="${site}${t.path}">
  <meta property="og:image" content="${site}/share.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${site}${t.path}">${Object.entries(languages).map(([l, x]) => `
  <link rel="alternate" hreflang="${l}" href="${site}${x.path}">`).join('')}
  <link rel="alternate" hreflang="x-default" href="${site}/">` : ''}
  <link rel="icon" href="/logo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css">
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
  <a class="skip" href="#main">${t.skip}</a>
  <header class="top wrap">
    <p class="brand"><img src="/logo.svg" alt="" width="48" height="48">VNC Worldwide</p>
    <nav class="langs" aria-label="${t.language}">${Object.entries(languages).map(([l, x]) => `
      <a href="${x.path}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="page"' : ''}>${x.name}</a>`).join('')}
    </nav>
  </header>
  <main id="main">
    <div class="intro wrap">
      <h1>${t.headline.map((x) => `<span>${x}</span>`).join(' ')}</h1>
      <div class="about">
        <p lang="en">Victory Christian Network of Churches</p>
        <a class="button" href="#find">${t.find}</a>
      </div>
    </div>
    <div class="book"><img src="/book.svg" alt="" width="1360" height="900"></div>
    <section class="week wrap" aria-labelledby="week">
      <h2 class="sr" id="week">${t.gatherings}</h2>
      <ul>${gatherings.map((g) => card(g, lang)).join('')}
      </ul>
    </section>
    <section class="find wrap" id="find">
      <div class="head">
        <div>
          <h2>${address.street} <span>${address.postcode} ${t.city}</span></h2>
          <p class="contact">
            <a href="mailto:${contact.email}">${contact.email}</a>
            <a href="tel:${contact.phone.replaceAll(' ', '')}">${contact.phone}</a>
          </p>
        </div>
        <a class="button" href="${directions}">${t.directions}</a>
      </div>
      <div class="map">
        <img src="/map.svg" alt="${t.map}" width="1600" height="760" loading="lazy">
        <svg aria-hidden="true" width="56" height="68" viewBox="0 0 56 68"><path d="M28 66C28 66 52 42 52 26A24 24 0 0 0 4 26C4 42 28 66 28 66Z" fill="#801624" stroke="#fff" stroke-width="3"/><circle cx="28" cy="26" r="8" fill="#fff"/></svg>
      </div>
    </section>
  </main>
  <footer class="wrap">
    <ul class="social">${Object.entries(social).map(([name, url]) => `
      <li><a href="${url}">${name}</a></li>`).join('')}
    </ul>
    <p>${t.mapData} <a href="https://www.openstreetmap.org/copyright">${t.contributors}</a></p>
  </footer>
  <script type="module" src="/page.js"></script>
</body>
</html>
`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  rmSync('dist', { recursive: true, force: true });
  cpSync('static', 'dist', { recursive: true });
  for (const [lang, t] of Object.entries(languages)) {
    mkdirSync(`dist${t.path}`, { recursive: true });
    writeFileSync(`dist${t.path === '/' ? '' : t.path}/index.html`, page(lang));
  }
  // Both need full addresses, which only the Vercel build knows.
  if (site) {
    writeFileSync('dist/sitemap.xml', sitemap(site));
    writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
  }
  console.log('Built dist/');
}
