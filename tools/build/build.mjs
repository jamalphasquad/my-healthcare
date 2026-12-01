import fs from 'node:fs';
import { SITE, LAYOUT, write, img, abs, EDITOR, editorPath, setRetired, UNLINKED } from './lib.mjs';
import { home, clinicsIndex, clinicPage, articlesIndex, articlePage, dueDateCalc, bmiCalc } from './pages.mjs';
import { staticPages } from './static-pages.mjs';
import { CLINICS as RAW_CLINICS, NETWORKS, SERVICES, COMING_SOON } from './clinics.mjs';
import { normalizeClinic, deriveAreas } from './clinic-data.mjs';
import { NEWS } from './articles-news.mjs';
import { GUIDES } from './articles-guides.mjs';
import { OCT_2026 } from './articles-2026-10.mjs';
import { OCT_2026_B } from './articles-2026-10b.mjs';
import { OCT_2026_C } from './articles-2026-10c.mjs';
import { OCT_2026_D } from './articles-2026-10d.mjs';
import { OCT_2026_E } from './articles-2026-10e.mjs';
import { OCT_2026_F } from './articles-2026-10f.mjs';
import { OCT_2026_G } from './articles-2026-10g.mjs';
import { NOV_2026_A } from './articles-2026-11a.mjs';
import { NOV_2026_B } from './articles-2026-11b.mjs';
import { NOV_2026_C } from './articles-2026-11c.mjs';
import { NOV_2026_D } from './articles-2026-11d.mjs';
import { NOV_2026_E } from './articles-2026-11e.mjs';
import { NOV_2026_F } from './articles-2026-11f.mjs';
import { NOV_2026_G } from './articles-2026-11g.mjs';
import { NOV_2026_H } from './articles-2026-11h.mjs';
import { NOV_2026_I } from './articles-2026-11i.mjs';
import { NOV_2026_J } from './articles-2026-11j.mjs';
import { NOV_2026_K } from './articles-2026-11k.mjs';
import { SEO } from './seo.mjs';
import { GBP } from './gbp.mjs';
import { buildIndex, searchPage } from './search.mjs';
import { buildCollections } from './collections.mjs';

const ALL_ARTICLES = [...NOV_2026_K, ...NOV_2026_J, ...NOV_2026_I, ...NOV_2026_H, ...NOV_2026_G, ...NOV_2026_F, ...NOV_2026_E, ...NOV_2026_D, ...NOV_2026_C, ...NOV_2026_B, ...NOV_2026_A, ...OCT_2026_G, ...OCT_2026_F, ...OCT_2026_E, ...OCT_2026_D, ...OCT_2026_C, ...OCT_2026_B, ...OCT_2026, ...NEWS, ...GUIDES]; // newest first
// Articles removed from the site on 1 Dec 2026 (directory-first plan). Only articles about getting care in
// Malaysia stay: vaccines, screening, tests, certificates, schemes, using the health system, and treatments listed
// clinics offer. Removed URLs answer 410 Gone, or 301 to a kept page that covers the same need (REDIRECTS);
// the build writes both lists into functions/_middleware.js and drops any leftover links to them.
// The source files keep the text, so an article can come back by deleting its slug here.
const REMOVED = new Set([
  'maternity-paternity-leave-cuti-bersalin-malaysia', 'malay-medical-terms-in-english', 'cara-hilangkan-sedu-hiccups-malaysia',
  'pantang-larang-makanan-pesakit-buah-pinggang-kidney-diet-malaysia', 'prednisolone-steroid-untuk-apa-malaysia',
  'painkillers-paracetamol-ibuprofen-malaysia', 'haze-air-quality-klang-valley',
  // Condition, symptom and medicine-advice articles (directory-first plan, 1 Dec 2026).
  'acne-malaysia', 'allergies-resdung-antihistamines-malaysia', 'anaemia-iron-deficiency-malaysia', 'anxiety-malaysia',
  'appendicitis-malaysia', 'asthma-asma-inhaler-malaysia', 'bartholin-cyst-ovarian-cyst-fibroids-malaysia',
  'blood-pressure-cholesterol-malaysia', 'blood-test-results-explained-malaysia', 'bmi-calculator-malaysia',
  'boils-styes-bisul-ketumbit-malaysia', 'check-blood-pressure-at-home', 'chickenpox-malaysia',
  'conjunctivitis-red-eyes-malaysia', 'constipation-sembelit-malaysia', 'contraception-malaysia',
  'dengue-klang-valley-first-three-days', 'diarrhoea-cirit-birit-malaysia', 'enlarged-prostate-psa-test-malaysia',
  'fever-in-children-malaysia', 'floods-health-risks-malaysia', 'food-poisoning-gastroenteritis-malaysia',
  'frozen-shoulder-pain-malaysia', 'g6pd-deficiency-malaysia', 'gerd-acid-reflux-malaysia', 'gestational-diabetes-bsp-malaysia',
  'gout-malaysia', 'headaches-malaysia', 'hepatitis-b-malaysia', 'hfmd-children-malaysia', 'hiv-malaysia',
  'influenza-a-malaysia', 'itchy-skin-eczema-hives-malaysia', 'kencing-berbuih-kidney-disease-malaysia',
  'kencing-berdarah-blood-in-urine-malaysia', 'kidney-stones-batu-karang-malaysia', 'klinik-pergigian-kerajaan-malaysia',
  'kurap-panau-fungal-skin-infection-malaysia', 'low-blood-pressure-darah-rendah-malaysia', 'mouth-ulcers-cold-sores-malaysia',
  'normal-blood-sugar-level-malaysia', 'normal-body-temperature-fever-adults-malaysia',
  'normal-heart-rate-palpitations-malaysia', 'pcos-malaysia', 'period-pain-senggugut-malaysia', 'persistent-cough-malaysia',
  'piles-buasir-malaysia', 'platelet-count-dengue-malaysia', 'pneumonia-pneumococcal-vaccine-malaysia',
  'pregnancy-due-date-calculator-malaysia', 'pregnancy-test-early-signs-malaysia', 'psoriasis-malaysia',
  'rotavirus-vaccine-malaysia', 'rsv-malaysia', 'sakit-dada-chest-pain-malaysia', 'sakit-gigi-toothache-malaysia',
  'sakit-pinggang-lower-back-pain-malaysia', 'sakit-tumit-heel-pain-plantar-fasciitis-malaysia', 'scabies-kudis-buta-malaysia',
  'seizures-sawan-epilepsy-malaysia', 'semut-charlie-paederus-dermatitis-malaysia', 'shingles-kayap-malaysia',
  'skin-tags-keloids-lipomas-moles-malaysia', 'slipped-disc-sciatica-malaysia', 'stomach-pain-gastric-malaysia',
  'stroke-heart-attack-kuala-lumpur', 'tanda-sakit-jantung-heart-disease-signs-malaysia',
  'tanda-tanda-awal-kanser-cancer-signs-malaysia', 'thyroid-hyperthyroidism-hypothyroidism-malaysia',
  'tonsillitis-sore-throat-malaysia', 'trigger-finger-carpal-tunnel-malaysia', 'tuberculosis-tb-malaysia',
  'urti-common-cold-selsema-malaysia', 'uti-urinary-tract-infection-malaysia', 'vertigo-dizziness-malaysia',
  'vomiting-muntah-malaysia', 'warts-ketuat-malaysia',
]);
const REDIRECTS = {
  'rotavirus-vaccine-malaysia': '/articles/baby-vaccination-schedule-malaysia/',
  'pneumonia-pneumococcal-vaccine-malaysia': '/articles/flu-vaccine-malaysia/',
  'hiv-malaysia': '/articles/syphilis-sti-testing-malaysia/',
  'klinik-pergigian-kerajaan-malaysia': '/articles/klinik-kesihatan-malaysia/',
  'stroke-heart-attack-kuala-lumpur': '/articles/clinic-or-emergency-department/',
  'sakit-dada-chest-pain-malaysia': '/articles/clinic-or-emergency-department/',
};
for (const s of REMOVED) if (!ALL_ARTICLES.some((a) => a.slug === s)) throw new Error('REMOVED lists an unknown article: ' + s);
for (const s of Object.keys(REDIRECTS)) if (!REMOVED.has(s)) throw new Error('REDIRECTS lists an article that is not removed: ' + s);
const ARTICLES = ALL_ARTICLES.filter((a) => !REMOVED.has(a.slug));
for (const t of Object.values(REDIRECTS)) if (!ARTICLES.some((a) => t === `/articles/${a.slug}/`)) throw new Error('REDIRECTS points to a missing article: ' + t);
// Older slugs merged into another article in Nov 2026 (were hard-coded in functions/_middleware.js).
const MERGED = {
  'sakit-kepala-sebelah-kiri-kanan-headache-malaysia': 'headaches-malaysia',
  'ubat-sakit-tekak-sore-throat-malaysia': 'tonsillitis-sore-throat-malaysia',
  'sakit-perut-kiri-kanan-abdominal-pain-malaysia': 'stomach-pain-gastric-malaysia',
  'ubat-batuk-cough-medicine-malaysia': 'persistent-cough-malaysia',
  'bacaan-kolesterol-normal-cholesterol-malaysia': 'blood-pressure-cholesterol-malaysia',
  'world-diabetes-day-2026-kl': 'normal-blood-sugar-level-malaysia',
  'world-mental-health-day-2026-malaysia': 'anxiety-malaysia',
  'undiagnosed-diabetes-high-blood-pressure-young-adults': 'free-health-screening-malaysia',
};
setRetired(REMOVED, REDIRECTS);
// Footer and articles-page topics. The kept guides are grouped by what the reader needs to get done (1 Dec 2026), not by body system.
const TOPICS = [['vaccines', 'Vaccines & injections'], ['screening', 'Screening & tests'], ['schemes', 'Schemes & paperwork'], ['using-care', 'Clinics & the health system'], ['aesthetics', 'Aesthetics & weight']];
const TOPIC_OF = {
  vaccines: ['baby-vaccination-schedule-malaysia', 'dengue-vaccine-qdenga-malaysia', 'flu-vaccine-malaysia', 'hpv-vaccine-malaysia', 'tetanus-injection-att-malaysia', 'typhoid-injection-food-handlers-malaysia', 'umrah-haj-vaccine-meningitis-malaysia'],
  screening: ['bowel-cancer-screening-malaysia', 'breast-cancer-screening-malaysia', 'free-health-screening-malaysia', 'pap-smear-hpv-test-malaysia', 'syphilis-sti-testing-malaysia', 'thalassaemia-screening-malaysia'],
  schemes: ['budget-2027-health-malaysia', 'fomema-medical-check-up', 'fomema-online-result-check', 'mediasas-malaysia', 'medical-certificate-mc-malaysia', 'mysalam-malaysia', 'peka-b40-malaysia'],
  'using-care': ['clinic-or-emergency-department', 'klinik-kesihatan-malaysia'],
  aesthetics: ['pico-laser-melasma-malaysia', 'skin-boosters-malaysia', 'weight-loss-injections-malaysia'],
};
for (const a of ARTICLES) {
  const cat = Object.keys(TOPIC_OF).find((k) => TOPIC_OF[k].includes(a.slug));
  if (!cat) throw new Error('No topic for article ' + a.slug + ' (add it to TOPIC_OF in build.mjs)');
  a.cat = cat; a.catLabel = TOPICS.find(([k]) => k === cat)[1];
}
if (TOPICS.some(([cat]) => !ARTICLES.some((a) => a.cat === cat))) throw new Error('A topic has no articles');

for (const c of RAW_CLINICS) if (SEO[c.slug]) [c.seoTitle, c.seoDesc] = SEO[c.slug];
for (const c of RAW_CLINICS) if (GBP[c.slug]) Object.assign(c, GBP[c.slug]); // match Google Business Profiles
// Confirmed listings first everywhere (stable sort keeps the hand-picked order within each group).
const CLINICS = RAW_CLINICS.map((c) => normalizeClinic(c, NETWORKS)).sort((a, b) => a.incomplete - b.incomplete);
const dup = CLINICS.map((c) => c.slug).find((s, i, all) => all.indexOf(s) !== i);
if (dup) throw new Error('Duplicate clinic slug: ' + dup);
// Listings whose text is still a shared template (same sentence, only the name swapped) stay live
// for visitors but out of Google's index and the sitemap until they get details of their own.
// Remove a slug from this set once its listing has its own description, services and confirmed hours.
const THIN_CLINICS = new Set([
  'klinik-kesihatan-taman-nirwana-ampang', 'klinik-kesihatan-hulu-kelang-ampang', 'klinik-mediviron-ampang-point',
  'klinik-mediviron-taman-cahaya-indah-ampang', 'klinik-mediviron-taman-nirwana-ampang', 'klinik-kesihatan-cheras',
  'klinik-kesihatan-cheras-baru', 'klinik-kesihatan-bandar-tun-razak-cheras', 'klinik-kesihatan-batu-9-cheras',
  'klinik-kesihatan-bandar-tun-hussein-onn-cheras', 'klinik-kesihatan-balakong-cheras', '24hr-klinik-medic-360-connaught-cheras',
  '24hr-klinik-medic-360-bandar-mahkota-cheras', 'klinik-mediviron-cyberjaya', 'klinik-mediviron-sri-hartamas-desa-sri-hartamas',
  'klinik-kesihatan-sungai-chua-kajang', 'klinik-kesihatan-sungai-sekamat-kajang', 'klinik-kesihatan-bandar-seri-putra-kajang',
  'klinik-mediviron-jalan-bukit-mewah-kajang', 'klinik-mediviron-kajang-sentral', 'klinik-mediviron-mutiara-heights-kajang',
  'klinik-mediviron-taman-putra-kajang', 'klinik-mediviron-sungai-long-kajang', 'klinik-kesihatan-ayer-molek-melaka',
  'klinik-kesihatan-bukit-rambai-melaka', 'klinik-kesihatan-cheng-melaka', 'klinik-kesihatan-klebang-besar-melaka',
  'klinik-kesihatan-jalan-gereja-melaka', 'klinik-kesihatan-tengkera-melaka', 'klinik-kesihatan-batu-berendam-melaka',
  'klinik-medic-360-ss2-petaling-jaya', 'klinik-kesihatan-puchong', 'klinik-kesihatan-batu-13-puchong',
  'klinik-mediviron-puchong-jaya', 'klinik-mediviron-pusat-bandar-puchong', 'klinik-mediviron-puchong-avenue',
  'klinik-mediviron-puchong-16-sierra', 'klinik-kesihatan-seremban-2', 'klinik-kesihatan-senawang-seremban',
  'klinik-kesihatan-ampangan-seremban', 'klinik-kesihatan-sikamat-seremban', 'klinik-mediviron-shah-alam-seksyen-7',
  'klinik-mediviron-i-city-shah-alam', 'klinik-mediviron-bukit-jelutong', 'klinik-mediviron-eco-ardence-shah-alam',
  'klinik-mediviron-kota-kemuning-shah-alam', 'klinik-mediviron-harmoni-square-elmina-shah-alam',
]);
for (const s of THIN_CLINICS) if (!CLINICS.some((c) => c.slug === s)) throw new Error('THIN_CLINICS lists an unknown clinic: ' + s);
for (const c of CLINICS) c.noindex = c.incomplete || THIN_CLINICS.has(c.slug);
const AREAS = deriveAreas(CLINICS);
const comingSoon = COMING_SOON.filter((n) => !AREAS.some((a) => a.label.toLowerCase() === n.toLowerCase()));
LAYOUT.areas = AREAS;

const fill = (html) => html
  .replace(/\{\{img:([^|]+)\|([^}]+)\}\}/g, (_, n, alt) => img(n, alt, { sizes: '(max-width: 760px) 100vw, 700px' }))
  .replace('{{calc:due-date}}', () => dueDateCalc('article-due'))
  .replace('{{calc:bmi}}', () => bmiCalc('article-bmi'));
for (const a of ARTICLES) {
  // Section ids become in-page anchors, so they must not repeat or reuse the ids the page
  // template already has (clinics block, FAQ, related articles, header search and nav).
  const ids = [...a.sections.map((s) => s.id), 'where', 'faq', 'rel-h', 'main', 'nav-links', 'search-modal', 'hs-list', 'hs-q', 'ms-list', 'ms-q'];
  const clash = ids.find((id, i) => ids.indexOf(id) !== i);
  if (clash) throw new Error(`Duplicate section id "${clash}" in article ${a.slug}`);
  for (const s of a.sections) s.html = fill(s.html);
  const text = [a.standfirst, ...(a.keyPoints || []), ...a.sections.map((s) => s.h + ' ' + s.html), ...(a.faqs || []).flat()].join(' ').replace(/<[^>]+>/g, ' ');
  a.words = text.split(/\s+/).filter(Boolean).length;
  a.mins = Math.max(3, Math.round(a.words / 200));
}
for (const a of ARTICLES) if (SEO[a.slug]) [a.seoTitle, a.desc] = SEO[a.slug];

// Only offer service filters that at least one clinic provides.
const services = SERVICES.filter(([k]) => CLINICS.some((c) => c.serviceKeys.includes(k)));
const ctx = { clinics: CLINICS, areas: AREAS, services, articles: ARTICLES, topics: TOPICS };
// Area, service and network landing pages first, so other pages can link to them.
const coll = buildCollections(ctx);
ctx.coll = coll;
LAYOUT.services = coll.serviceLinks || [];
const collectionPages = [...coll.areas, ...coll.services, ...coll.networks];
home({ ...ctx, faqs: FAQS(), featuredSlug: 'breast-cancer-screening-malaysia', comingSoon });
clinicsIndex(ctx);
for (const c of CLINICS) clinicPage(c, ctx);
articlesIndex({ ...ctx, featuredSlug: 'free-health-screening-malaysia' });
for (const a of ARTICLES) articlePage(a, ctx);
staticPages(TOPICS, ARTICLES);
searchPage(TOPICS);
const indexed = buildIndex({ ...ctx, collectionPages });

// sitemap + robots
const urls = [
  ['/', '1.0', 'weekly'], ['/clinics/', '0.9', 'weekly'], ['/articles/', '0.9', 'daily'],
  ...collectionPages.filter((x) => !x.noindex).map((x) => [x.url, '0.8', 'weekly', x.image]),
  ...CLINICS.filter((c) => !c.noindex).map((c) => [`/clinics/${c.slug}/`, '0.8', 'monthly', c.image]),
  ...ARTICLES.filter((a) => !a.noindex).map((a) => [`/articles/${a.slug}/`, '0.7', 'monthly', a.image, a.modified]),
  ['/about/', '0.4', 'yearly'], ['/contact/', '0.4', 'yearly'], ['/privacy/', '0.2', 'yearly'],
  ...(EDITOR ? [[editorPath(), '0.4', 'monthly']] : []),
];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(([p, pr, cf, im, mod]) => `  <url><loc>${abs(p)}</loc><lastmod>${mod || SITE.updated}</lastmod><changefreq>${cf}</changefreq><priority>${pr}</priority>${im ? `<image:image><image:loc>${abs(`/assets/img/${im}-og.jpg`)}</image:loc></image:image>` : ''}</url>`).join('\n')}
</urlset>
`);
if (SITE.indexNowKey) write(`${SITE.indexNowKey}.txt`, SITE.indexNowKey);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

// Cloudflare Pages config (not served as pages).
// _headers: caching and security headers. CSS/JS URLs carry ?v=, images keep their names, so they get shorter lifetimes.
write('_headers', `/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=(self)

/assets/img/*
  Cache-Control: public, max-age=2592000

/assets/css/*
  Cache-Control: public, max-age=86400

/assets/js/*
  Cache-Control: public, max-age=86400

/assets/search-index.json
  Cache-Control: public, max-age=3600

/assets/cards/*
  Cache-Control: public, max-age=86400
`);
// _routes.json: only run the www-redirect function (functions/_middleware.js) for pages, not static files.
write('_routes.json', JSON.stringify({ version: 1, include: ['/*'], exclude: ['/assets/*', '/favicon*', '/apple-touch-icon.png', '/site.webmanifest', '/robots.txt', '/sitemap.xml'] }, null, 2) + '\n');
// functions/_middleware.js: 301 for removed or merged articles that a kept page covers, 410 Gone for the rest.
{
  const moved = {}, gone = [];
  for (const [old, to] of Object.entries(MERGED)) {
    if (!REMOVED.has(to)) moved[old] = `/articles/${to}/`;
    else if (REDIRECTS[to]) moved[old] = REDIRECTS[to];
    else gone.push(old);
  }
  for (const s of REMOVED) if (REDIRECTS[s]) moved[s] = REDIRECTS[s]; else gone.push(s);
  const mw = fs.readFileSync('functions/_middleware.js', 'utf8');
  const list = (v) => JSON.stringify(v, null, 2).replace(/\n/g, '\r\n');
  const block = ['// BEGIN RETIRED (written by tools/build/build.mjs from REMOVED, REDIRECTS and MERGED; edit those, not this)',
    `const MOVED = ${list(moved)};`, `const GONE = new Set(${list(gone.sort())});`, '// END RETIRED'].join('\r\n');
  const next = mw.replace(/\/\/ BEGIN RETIRED[\s\S]*?\/\/ END RETIRED/, () => block);
  if (next === mw && !mw.includes(block)) throw new Error('functions/_middleware.js has no BEGIN/END RETIRED block');
  if (next !== mw) fs.writeFileSync('functions/_middleware.js', next);
  console.log(`retired articles: ${Object.keys(moved).length} redirected, ${gone.length} gone`);
  const left = {}; for (const [, slug] of UNLINKED) left[slug] = (left[slug] || 0) + 1;
  console.log(`unlinked ${UNLINKED.length} links to removed articles:`, JSON.stringify(left));
  for (const [rel, slug, text] of UNLINKED) console.log(`  ${rel}: "${text}" (${slug})`);
}
console.log('built', ARTICLES.length, 'articles,', CLINICS.length, 'clinics,', `${coll.areas.length} area / ${coll.services.length} service / ${coll.networks.length} network pages,`, indexed, 'search docs;', ARTICLES.map((a) => a.slug + ':' + a.words).join(' '));

function FAQS() {
  return [
    ['What number do I call in a medical emergency in Malaysia?', 'Call <a href="tel:999">999</a> from any phone. From a mobile phone, <a href="tel:112">112</a> also connects you to emergency services.'],
    ['How do I find a clinic that is open now in Kuala Lumpur?', 'Use the clinic directory above. Each listing shows opening hours in Malaysia time, and the “Open now” switch shows clinics open at this moment. Hours can differ on public holidays, so please call ahead.'],
    ['Do I need a referral to see a specialist?', 'Private specialist centres in Kuala Lumpur usually accept appointments without a referral, although some insurers ask for a GP letter. Government hospitals generally require a referral for specialist clinics.'],
    ['Can I get free health screening in Kuala Lumpur?', 'Yes, if you are eligible. PERKESO contributors aged 40–59 can book free screening through the SEHATi app, PeKa B40 covers eligible lower-income Malaysians aged 40 and over, and LPPKN offers free or subsidised mammograms for women aged 40–70. See our <a href="/articles/free-health-screening-malaysia/">screening guide</a>.'],
    ['How do I get my clinic listed?', 'Listing is free. <a href="/contact/#list">Send us</a> your clinic details and registration information, and we will check them before publishing.'],
  ];
}
