// Cloudflare Pages middleware: keep one canonical host for search engines.
// - www.healthcaredirectory.my            -> 301 to healthcaredirectory.my (path and query kept)
// - healthcaredirectory.pages.dev         -> 301 to healthcaredirectory.my
// - <hash>.healthcaredirectory.pages.dev  -> served, but marked noindex (deploy previews)
// - /articles/<old slug>/ (see MOVED)     -> 301 to the page that now covers it
// - /articles/<removed slug>/ (see GONE)  -> 410 Gone
// _routes.json (written by the build) keeps static assets out of this function.
const CANONICAL = 'healthcaredirectory.my';
const PAGES_HOST = 'healthcaredirectory.pages.dev';
// _headers doesn't apply to responses made here, so the redirect sets HSTS itself.
const HSTS = 'max-age=31536000; includeSubDomains';
// Removed or merged articles. MOVED: old slug -> path of the page that now covers it (301).
// GONE: removed for good (410, with the 404 page as the body). Handled here rather than in _redirects,
// because this function runs for every page URL.
// BEGIN RETIRED (written by tools/build/build.mjs from REMOVED, REDIRECTS and MERGED; edit those, not this)
const MOVED = {
  "undiagnosed-diabetes-high-blood-pressure-young-adults": "/articles/free-health-screening-malaysia/",
  "hiv-malaysia": "/articles/syphilis-sti-testing-malaysia/",
  "klinik-pergigian-kerajaan-malaysia": "/articles/klinik-kesihatan-malaysia/",
  "pneumonia-pneumococcal-vaccine-malaysia": "/articles/flu-vaccine-malaysia/",
  "rotavirus-vaccine-malaysia": "/articles/baby-vaccination-schedule-malaysia/",
  "sakit-dada-chest-pain-malaysia": "/articles/clinic-or-emergency-department/",
  "stroke-heart-attack-kuala-lumpur": "/articles/clinic-or-emergency-department/"
};
const GONE = new Set([
  "acne-malaysia",
  "allergies-resdung-antihistamines-malaysia",
  "anaemia-iron-deficiency-malaysia",
  "anxiety-malaysia",
  "appendicitis-malaysia",
  "asthma-asma-inhaler-malaysia",
  "bacaan-kolesterol-normal-cholesterol-malaysia",
  "bartholin-cyst-ovarian-cyst-fibroids-malaysia",
  "blood-pressure-cholesterol-malaysia",
  "blood-test-results-explained-malaysia",
  "bmi-calculator-malaysia",
  "boils-styes-bisul-ketumbit-malaysia",
  "cara-hilangkan-sedu-hiccups-malaysia",
  "check-blood-pressure-at-home",
  "chickenpox-malaysia",
  "conjunctivitis-red-eyes-malaysia",
  "constipation-sembelit-malaysia",
  "contraception-malaysia",
  "dengue-klang-valley-first-three-days",
  "diarrhoea-cirit-birit-malaysia",
  "enlarged-prostate-psa-test-malaysia",
  "fever-in-children-malaysia",
  "floods-health-risks-malaysia",
  "food-poisoning-gastroenteritis-malaysia",
  "frozen-shoulder-pain-malaysia",
  "g6pd-deficiency-malaysia",
  "gerd-acid-reflux-malaysia",
  "gestational-diabetes-bsp-malaysia",
  "gout-malaysia",
  "haze-air-quality-klang-valley",
  "headaches-malaysia",
  "hepatitis-b-malaysia",
  "hfmd-children-malaysia",
  "influenza-a-malaysia",
  "itchy-skin-eczema-hives-malaysia",
  "kencing-berbuih-kidney-disease-malaysia",
  "kencing-berdarah-blood-in-urine-malaysia",
  "kidney-stones-batu-karang-malaysia",
  "kurap-panau-fungal-skin-infection-malaysia",
  "low-blood-pressure-darah-rendah-malaysia",
  "malay-medical-terms-in-english",
  "maternity-paternity-leave-cuti-bersalin-malaysia",
  "mouth-ulcers-cold-sores-malaysia",
  "normal-blood-sugar-level-malaysia",
  "normal-body-temperature-fever-adults-malaysia",
  "normal-heart-rate-palpitations-malaysia",
  "painkillers-paracetamol-ibuprofen-malaysia",
  "pantang-larang-makanan-pesakit-buah-pinggang-kidney-diet-malaysia",
  "pcos-malaysia",
  "period-pain-senggugut-malaysia",
  "persistent-cough-malaysia",
  "piles-buasir-malaysia",
  "platelet-count-dengue-malaysia",
  "prednisolone-steroid-untuk-apa-malaysia",
  "pregnancy-due-date-calculator-malaysia",
  "pregnancy-test-early-signs-malaysia",
  "psoriasis-malaysia",
  "rsv-malaysia",
  "sakit-gigi-toothache-malaysia",
  "sakit-kepala-sebelah-kiri-kanan-headache-malaysia",
  "sakit-perut-kiri-kanan-abdominal-pain-malaysia",
  "sakit-pinggang-lower-back-pain-malaysia",
  "sakit-tumit-heel-pain-plantar-fasciitis-malaysia",
  "scabies-kudis-buta-malaysia",
  "seizures-sawan-epilepsy-malaysia",
  "semut-charlie-paederus-dermatitis-malaysia",
  "shingles-kayap-malaysia",
  "skin-tags-keloids-lipomas-moles-malaysia",
  "slipped-disc-sciatica-malaysia",
  "stomach-pain-gastric-malaysia",
  "tanda-sakit-jantung-heart-disease-signs-malaysia",
  "tanda-tanda-awal-kanser-cancer-signs-malaysia",
  "thyroid-hyperthyroidism-hypothyroidism-malaysia",
  "tonsillitis-sore-throat-malaysia",
  "trigger-finger-carpal-tunnel-malaysia",
  "tuberculosis-tb-malaysia",
  "ubat-batuk-cough-medicine-malaysia",
  "ubat-sakit-tekak-sore-throat-malaysia",
  "urti-common-cold-selsema-malaysia",
  "uti-urinary-tract-infection-malaysia",
  "vertigo-dizziness-malaysia",
  "vomiting-muntah-malaysia",
  "warts-ketuat-malaysia",
  "world-diabetes-day-2026-kl",
  "world-mental-health-day-2026-malaysia"
]);
// END RETIRED

export async function onRequest({ request, next, env }) {
  const url = new URL(request.url);
  const old = /^\/articles\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/.exec(url.pathname);
  const moved = old && Object.hasOwn(MOVED, old[1]) ? MOVED[old[1]] : null;
  if (moved) url.pathname = moved;
  if (moved || url.hostname === `www.${CANONICAL}` || url.hostname === PAGES_HOST) {
    // Deploy previews keep their own host so redirects can be tested there.
    if (!url.hostname.endsWith(`.${PAGES_HOST}`)) url.hostname = CANONICAL;
    url.protocol = 'https:';
    url.port = '';
    return new Response(null, { status: 301, headers: { Location: url.toString(), 'Strict-Transport-Security': HSTS } });
  }
  if (old && GONE.has(old[1])) {
    const page = await env.ASSETS.fetch(new URL('/404.html', url));
    const gone = new Response(page.body, { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Strict-Transport-Security': HSTS } });
    return gone;
  }
  const res = await next();
  if (url.hostname.endsWith(`.${PAGES_HOST}`)) {
    const out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return out;
  }
  return res;
}
