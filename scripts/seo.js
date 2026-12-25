// Genera sitemap.xml e robots.txt prima di ogni build.
// Cambia SITE con il dominio vero del sito (senza / finale).
const fs = require('fs');
const path = require('path');

const SITE = process.env.SITE_URL || 'https://www.futurecraft.info';
const pages = [
  { loc: '/', priority: '1.0' },
  { loc: '/servizi', priority: '0.9' },
  ...['management', 'consulenza', 'shooting', 'comparse', 'social-media', 'brand-identity', 'sviluppo', 'presenza-online', 'tour-virtuali', 'contenuti-ai'].map((s) => ({ loc: `/servizi/${s}`, priority: '0.8' })),
  { loc: '/about', priority: '0.7' },
  { loc: '/contact', priority: '0.8' },
];
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p.loc}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`;
const pub = path.join(__dirname, '..', 'public');
fs.writeFileSync(path.join(pub, 'sitemap.xml'), xml);
fs.writeFileSync(path.join(pub, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('sitemap.xml e robots.txt pronti per', SITE);
