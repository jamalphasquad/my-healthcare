import fs from 'node:fs';
import { SITE, LAYOUT, write, img, abs, EDITOR, editorPath } from './lib.mjs';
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

const ARTICLES = [...NOV_2026_K, ...NOV_2026_J, ...NOV_2026_I, ...NOV_2026_H, ...NOV_2026_G, ...NOV_2026_F, ...NOV_2026_E, ...NOV_2026_D, ...NOV_2026_C, ...NOV_2026_B, ...NOV_2026_A, ...OCT_2026_G, ...OCT_2026_F, ...OCT_2026_E, ...OCT_2026_D, ...OCT_2026_C, ...OCT_2026_B, ...OCT_2026, ...NEWS, ...GUIDES]; // newest first
// Footer topic links, kept to categories that have at least one article.
const TOPICS = [['prevention', 'Prevention'], ['heart-diabetes', 'Heart & diabetes'], ['weight', 'Weight & metabolism'], ['aesthetics', 'Aesthetics & skin'], ['womens-health', "Women's health"], ['mental-wellbeing', 'Mental wellbeing'], ['guides', 'Guides'], ['clinic-guides', 'Clinic guides']]
  .filter(([cat]) => ARTICLES.some((a) => a.cat === cat));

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
// Articles kept live for readers but out of Google's index (and the sitemap): off-topic for a clinic
// directory, or medicine/diet advice without clinical review. Reviewed 24 Nov 2026.
const NOINDEX = new Set([
  'maternity-paternity-leave-cuti-bersalin-malaysia', 'malay-medical-terms-in-english', 'cara-hilangkan-sedu-hiccups-malaysia',
  'pantang-larang-makanan-pesakit-buah-pinggang-kidney-diet-malaysia', 'prednisolone-steroid-untuk-apa-malaysia',
  'painkillers-paracetamol-ibuprofen-malaysia', 'haze-air-quality-klang-valley',
  // Directory-first plan (1 Dec 2026): only articles about getting care in Malaysia (vaccines, screening,
  // tests, certificates, schemes, using the health system, treatments listed clinics offer) stay indexed.
  // Condition, symptom and medicine-advice articles stay on the site for readers but out of Google's index.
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
for (const s of NOINDEX) if (!ARTICLES.some((a) => a.slug === s)) throw new Error('NOINDEX lists an unknown article: ' + s);
for (const a of ARTICLES) a.noindex = NOINDEX.has(a.slug);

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
