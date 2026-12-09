// Landing pages generated from the clinic data:
//   area pages     /clinics/<area>/          e.g. /clinics/mont-kiara/
//   service pages  /clinics/<service>/       e.g. /clinics/open-sunday/  (only when 2+ clinics qualify)
//   network pages  /clinics/<network>/       e.g. /clinics/klinik-segara/
import { head, header, footer, crumbs, crumbsLd, write, esc, abs, ORG, WEBSITE, SITE, LAYOUT } from './lib.mjs';
import { clinicCard, rangeText, firstPage, pagedList, pager, listedText, summaryHours, guideLinks, panels, listTools, nearMsg } from './pages.mjs';
import { nearestClinics, kmText } from './clinic-data.mjs';
import { AREA_INFO } from './areas.mjs';

const MIN_CLINICS = 2;
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const cut = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,·:–-]\s*$/, ''));
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const list = (names) => (names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`);
const time = (m) => { if (m >= 1440) return 'midnight'; const h = Math.floor(m / 60), mm = m % 60; return `${h % 12 || 12}${mm ? ':' + String(mm).padStart(2, '0') : ''}${h < 12 ? 'am' : 'pm'}`; };

// --- hours helpers -------------------------------------------------------------------
const closing = (h, d) => (h && h[d] && h[d].length ? h[d][h[d].length - 1][1] : null);
const latestClose = (h) => Math.max(...[0, 1, 2, 3, 4, 5, 6].map((d) => closing(h, d) || 0));
const opensOn = (c, d) => !!(c.hours && c.hours[d] && c.hours[d].length);
const weekendDays = (c) => [6, 0].filter((d) => opensOn(c, d));
const dayHours = (c, d) => (c.hours ? rangeText(c.hours[d]) : 'Call to confirm');
const hasPanel = (c, p) => panels(c).includes(p);
const stateName = (c) => (c.state === 'Pulau Pinang' ? 'Penang' : c.state);
// Bilingual title: people search for both "clinics in Cheras" and "klinik Cheras". Longest option that fits.
const placeTitle = (label, where) => [`Clinics in ${where} (Klinik ${label}): Hours & Phone`, `Clinics in ${label} (Klinik ${label}): Hours & Phone`, `Clinics in ${where}: Hours & Phone`, `Clinics in ${label}: Hours & Phone`, `Clinics in ${label}`].find((t) => t.length <= 60);
const hoursTable = (cs, first) => `<h2 id="hours"${first ? ' style="margin-top:0"' : ''}>Opening hours at a glance</h2>
<div class="table-wrap"><table><thead><tr><th>Clinic</th><th>Address</th><th>Opening hours</th></tr></thead><tbody>
${cs.map((c) => `<tr><td><a href="/clinics/${c.slug}/">${esc(c.name)}</a></td><td>${esc(c.addressLine)}</td><td>${esc(summaryHours(c.hours))}</td></tr>`).join('\n')}
</tbody></table></div>
<p>Hours can change on public holidays and during Ramadan, so call the clinic before you go.</p>`;
// Questions people search for about clinics in a place, answered from the listings.
const allDay = (c) => !!c.hours && [0, 1, 2, 3, 4, 5, 6].every((d) => (c.hours[d] || []).some(([a, b]) => a === 0 && b === 1440));
function placeFaqs(label, here, pool, info = {}) {
  const weekend = pool.filter((c) => weekendDays(c).length);
  // 24-hour clinics would read as "open until midnight", so the latest-closing answer skips them.
  const late = pool.filter((c) => c.hours && !allDay(c) && latestClose(c.hours) >= 1200).sort((x, y) => latestClose(y.hours) - latestClose(x.hours));
  const day24 = pool.filter(allDay);
  // Local guides (areas with AREA_INFO.public) also answer the 24-hour question, pointing to the nearest emergency department.
  const er = (info.public || []).find((f) => f.emergency);
  const faq24 = info.public ? [[`Is there a 24-hour clinic in or near ${label}?`, day24.length
    ? `${list(day24.map((c) => `<a href="/clinics/${c.slug}/">${esc(c.name)}</a>`))} ${day24.length > 1 ? 'are' : 'is'} open 24 hours.${er ? ` For emergencies, ${esc(er.name)} has a 24-hour emergency department.` : ''}`
    : `None of the clinics we list in or near ${esc(label)} are open 24 hours. See our list of <a href="/clinics/open-24-hours/">24-hour clinics</a>${er ? `, and for emergencies go to ${esc(er.name)}, which has a 24-hour emergency department, or call 999` : ''}.`]] : [];
  return [
    [`Which clinics are in ${label}?`, here.map((c) => `<a href="/clinics/${c.slug}/">${esc(c.name)}</a>${c.addressLine ? `, ${esc(c.addressLine)}` : ''}`).join('; ') + '.'],
    [`Is there a clinic open on weekends in or near ${label}?`, weekend.length
      ? `${list(weekend.map((c) => `${esc(c.name)} (${weekendDays(c).map((d) => DAYS[d]).join(' and ')})`))} ${weekend.length > 1 ? 'have' : 'has'} weekend hours.`
      : `None of the listed clinics in or near ${esc(label)} open at weekends. See our list of <a href="/clinics/open-saturday/">clinics open on Saturday</a>.`],
    ...(late.length ? [[`Which clinic near ${label} is open latest?`, `${esc(late[0].name)} is open until ${time(latestClose(late[0].hours))} on some days. Check the clinic page for each day’s hours.`]] : []),
    ...faq24,
    ...(info.faqs || []),
  ];
}

// Local guide section for areas with researched public facilities: government clinics, dental clinics and hospitals.
function publicSection(label, info) {
  if (!info.public?.length) return '';
  const rows = info.public.map((f) => `<tr><td><strong>${esc(f.name)}</strong>${f.type ? `<br><span style="font-size:14px;color:var(--muted-2)">${esc(f.type)}</span>` : ''}</td><td>${esc(f.address || '')}</td><td>${f.note || ''}</td></tr>`).join('\n');
  return `<h2 id="public">Klinik Kesihatan, dental clinics and hospitals near ${esc(label)}</h2>
${info.publicIntro ? `<p>${info.publicIntro}</p>` : ''}<div class="table-wrap"><table><thead><tr><th>Facility</th><th>Address</th><th>Good to know</th></tr></thead><tbody>
${rows}
</tbody></table></div>
<p>Government clinics charge Malaysians RM1 for an outpatient visit. See our guides to <a href="/articles/klinik-kesihatan-malaysia/">Klinik Kesihatan</a> and <a href="/articles/clinic-or-emergency-department/">clinic or emergency department</a>. In an emergency, call <a href="tel:999">999</a>.</p>
`;
}
const sourcesNote = (info) => (info.sources?.length ? `<p style="font-size:14px;color:var(--muted-2)">Sources for public facility details: ${info.sources.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.</p>
` : '');

// --- shared page template --------------------------------------------------------------
function page(p) {
  const url = `/clinics/${p.slug}/`;
  // A list page with too few confirmed listings is too thin to index (see noindex on clinic pages). Area pages are
  // built for single-clinic neighbourhoods on purpose (with nearby clinics and local notes), so they need just one.
  p.noindex = p.clinics.filter((c) => !c.incomplete).length < (p.minConfirmed || MIN_CLINICS);
  const items = [['/', 'Home'], ['/clinics/', 'Clinics'], [url, p.crumb]];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': abs(url) + '#page', url: abs(url), name: p.name, description: p.desc, inLanguage: SITE.lang, isPartOf: { '@id': SITE.url + '/#website' }, dateModified: SITE.updated,
        ...(p.geo ? { spatialCoverage: { '@type': 'Place', name: p.place, geo: { '@type': 'GeoCoordinates', latitude: +p.geo[0].toFixed(6), longitude: +p.geo[1].toFixed(6) } } } : {}) },
      { '@type': 'ItemList', name: p.name, numberOfItems: p.clinics.length, itemListElement: firstPage(p.clinics).map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/clinics/${c.slug}/`), name: c.name })) },
      crumbsLd(items),
      ...(p.faqs.length ? [{ '@type': 'FAQPage', mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) }] : []),
      ORG, WEBSITE,
    ],
  };
  const html = head({
    path: url, title: p.title, desc: p.desc,
    image: p.clinics[0].image, imageAlt: p.clinics[0].imageAlt,
    geo: p.geo ? { region: p.region, place: p.place, pos: p.geo.map((v) => +v.toFixed(5)) } : undefined,
    noindex: p.noindex,
    ld,
  }) + header('clinics') + `
<section class="wrap" style="padding-top:40px">
${crumbs(items)}
<div class="stack g16" style="margin:28px 0 28px;max-width:780px">
<span class="eyebrow">${p.eyebrow}</span>
<h1 class="h-hero" style="font-size:clamp(36px,5vw,58px)">${p.h1}</h1>
<p class="lede">${p.intro}</p>
${p.cta || ''}</div>
<ul class="facts-row" aria-label="At a glance">${p.facts.map((f) => `<li>${f}</li>`).join('')}</ul>
<div data-directory id="list"${pagedList(p.slug, p.clinics)} style="scroll-margin-top:90px;margin-top:36px">
<div class="section-head">
<div class="stack g10"><span class="eyebrow">Clinic list</span><h2 id="list-h" class="h-section" style="font-size:clamp(28px,3vw,38px)">${p.listHeading}</h2></div>
${listTools()}
</div>
${nearMsg}<p class="result-text" aria-live="polite">${listedText(p.clinics)}</p>
<div class="clinic-grid">
${firstPage(p.clinics).map((c) => clinicCard(c)).join('\n')}
</div>
<div class="empty" hidden><p>None of these clinics are open right now.</p><button type="button" class="btn" data-reset>Show all</button></div>
${pager(p.clinics)}<p class="note">Opening status uses Malaysia time (GMT+8) and published hours; please call ahead on public holidays.</p>
</div>
</section>

<section class="band" style="margin-top:56px"><div class="wrap section">
<div class="cp-body">
<div class="prose">
${p.body || ''}
${p.faqs.length ? `<h2 id="faq"${p.body ? '' : ' style="margin-top:0"'}>Frequently asked questions</h2>
<div class="qa">${p.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div>` : ''}
<p style="font-size:14px;color:var(--muted-2)">Listings last checked ${p.checked}. Spotted a change, or run a clinic ${p.where}? <a href="/contact/#list">Tell us</a>.</p>
</div>
<aside class="stack g24" aria-label="Related">
${p.mapQuery ? `<div class="stack g12"><h2 style="font-size:26px">Map</h2>
<iframe class="map" title="Map of ${esc(p.place)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(p.mapQuery)}&amp;output=embed"></iframe></div>` : ''}
${p.nearby?.length ? `<div class="stack g12"><h2 style="font-size:26px">${p.nearbyHeading}</h2>
<div class="mini-clinics">${p.nearby.map(({ c, km }) => `<a href="/clinics/${c.slug}/"${c.hours ? ` data-hours='${JSON.stringify(c.hours)}'` : ''}><span class="a">${esc(c.areaLabel)} &middot; ${kmText(km)} away</span><span class="n">${esc(c.name)}</span><span class="h">${esc(c.hours ? 'See hours' : 'Hours not confirmed yet')}</span></a>`).join('')}</div>
<p style="font-size:13px;color:var(--faint)">Straight-line distances.</p></div>` : ''}
${p.links.map(([h, links]) => links.length ? `<div class="stack g12"><h2 style="font-size:22px">${h}</h2><div class="chips">${links.map(([href, label]) => `<a class="chip" href="${href}">${esc(label)}</a>`).join('')}</div></div>` : '').join('\n')}
</aside>
</div>
</div></section>
` + footer(p.topics);
  write(`clinics/${p.slug}/index.html`, html);
}

// --- builders ---------------------------------------------------------------------------
export function buildCollections({ clinics, areas, topics, articles }) {
  const out = { areas: [], services: [], networks: [] };
  if (!clinics.length) return out;
  const taken = new Set(clinics.map((c) => c.slug));
  const claim = (slug, what) => { if (taken.has(slug)) throw new Error(`URL clash: /clinics/${slug}/ (${what})`); taken.add(slug); return slug; };
  const checked = new Date(SITE.updated + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  // Pages say "Kuala Lumpur" while every listing is in the Klang Valley, "Malaysia" once they spread further.
  const klangValley = clinics.every((c) => ['Kuala Lumpur', 'Selangor', 'Putrajaya'].includes(c.state));
  const scope = klangValley ? 'Kuala Lumpur' : 'Malaysia';
  const around = klangValley ? 'in and around Kuala Lumpur' : 'in Kuala Lumpur, Selangor and other states';
  const stateList = list([...new Set(clinics.map((c) => (c.state === 'Pulau Pinang' ? 'Penang' : c.state)))]);

  // ---- service pages (defined first so area pages can link to them)
  const SERVICES = [
    {
      slug: 'open-24-hours', crumb: 'Open 24 hours', name: `24-hour clinics in ${scope}`,
      test: (c) => c.hours && [0, 1, 2, 3, 4, 5, 6].every((d) => (c.hours[d] || []).some(([a, b]) => a === 0 && b >= 1440)),
      eyebrow: 'Klinik 24 jam', h1: 'Clinics open <em>24 hours</em>',
      intro: `GP clinics ${around} that stay open around the clock, every day of the week. Useful for fevers, infections and minor injuries at night. Tap “Near me” to see the nearest one first. For emergencies, call 999.`,
      title: () => `24 Hour Clinics Near Me in ${scope} (Klinik 24 Jam)`,
      desc: (n) => `${n} clinics open 24 hours (klinik 24 jam) ${around}. Find the nearest 24-hour clinic near you, with addresses, phone numbers and directions.`,
      body: (cs) => `<h2 id="by-state">24-hour clinics by state</h2>
${[...new Set(cs.map(stateName))].map((st) => `<h3>Klinik 24 jam in ${esc(st)}</h3>
<ul>${cs.filter((c) => stateName(c) === st).map((c) => `<li><a href="/clinics/${c.slug}/">${esc(c.name)}</a>, ${esc(c.areaLabel)}${c.locality !== c.areaLabel ? `, ${esc(c.locality)}` : ''}</li>`).join('')}</ul>`).join('\n')}`,
      column: ['State', (c) => (c.state === 'Pulau Pinang' ? 'Penang' : c.state)],
      faqs: () => [
        ['Where is the nearest 24-hour clinic to me?', 'Tap “Near me” above the list and allow location access. The list is then sorted with the nearest 24-hour clinic first, showing the distance to each. You can also browse the clinics by state below the list.'],
        ['Can I walk in to a 24-hour clinic at night?', 'Yes, 24-hour GP clinics accept walk-ins at any time. Calling first can save a wasted trip, as a doctor may occasionally be away on a home visit or the clinic may be busy.'],
        ['Is a 24-hour clinic the same as an emergency department?', 'No. A 24-hour clinic can treat everyday illness and minor injuries. For chest pain, difficulty breathing, signs of stroke, heavy bleeding or a serious injury, call <a href="tel:999">999</a> or go to a hospital emergency department. See our guide on <a href="/articles/clinic-or-emergency-department/">clinic or emergency department</a>.'],
      ],
    },
    {
      slug: 'open-late', crumb: 'Open late', name: `Clinics open late in ${scope}`,
      test: (c) => c.hours && latestClose(c.hours) >= 1260,
      eyebrow: 'Evening clinics', h1: 'Clinics <em>open late</em>',
      intro: 'When illness can’t wait until morning. Each of these clinics stays open until at least 9pm on some days. Check the table for each clinic’s closing times.',
      title: () => `Clinics Open Late in ${scope} (Until 9pm+)`,
      desc: (n) => `${n} clinics ${around} open until 9pm or later, with closing times for each day, phone numbers and directions.`,
      column: ['Closes', (c) => { const wd = closing(c.hours, 1), sat = closing(c.hours, 6), sun = closing(c.hours, 0); return [`Weekdays ${wd ? time(wd) : 'closed'}`, `Sat ${sat ? time(sat) : 'closed'}`, `Sun ${sun ? time(sun) : 'closed'}`].join(' · '); }],
      faqs: (cs) => {
        const latest = Math.max(...cs.map((c) => latestClose(c.hours)));
        const top = cs.filter((c) => latestClose(c.hours) === latest).map((c) => c.name);
        return [
          ['Which clinic stays open latest?', `${list(top)} ${top.length > 1 ? 'stay' : 'stays'} open until ${time(latest)} on some days. Closing times vary by day, so check the table above.`],
          ['What should I do if a clinic is already closed?', 'For anything serious, such as chest pain, difficulty breathing, signs of stroke or heavy bleeding, call <a href="tel:999">999</a> or go to the nearest hospital emergency department. Our guide on <a href="/articles/clinic-or-emergency-department/">clinic or emergency department</a> can help you decide.'],
        ];
      },
    },
    {
      slug: 'open-saturday', crumb: 'Open on Saturday', name: `Clinics open on Saturday in ${scope}`,
      test: (c) => opensOn(c, 6),
      eyebrow: 'Weekend clinics', h1: 'Clinics open on <em>Saturday</em>',
      intro: `Clinics ${around} with Saturday hours. Many close earlier than on weekdays, so check the time before you go.`,
      title: () => `Clinics Open on Saturday in ${scope}`,
      desc: (n) => `${n} clinics ${around} open on Saturday, with Saturday opening hours, phone numbers and directions for each.`,
      column: ['Saturday hours', (c) => rangeText(c.hours[6])],
      faqs: (cs) => {
        const allDay = cs.filter((c) => closing(c.hours, 6) >= 1080).map((c) => c.name);
        return [
          ['Which clinics are open on Saturday evening?', allDay.length ? `${list(allDay)} ${allDay.length > 1 ? 'are' : 'is'} open until 6pm or later on Saturdays.` : 'None of the listed clinics are open past 6pm on Saturdays. See the Saturday hours above.'],
          ['Are clinics open on public holidays?', 'Hours on public holidays often differ from normal Saturday hours. Please call the clinic before you go.'],
        ];
      },
    },
    {
      slug: 'open-sunday', crumb: 'Open on Sunday', name: `Clinics open on Sunday in ${scope}`,
      test: (c) => opensOn(c, 0),
      eyebrow: 'Weekend clinics', h1: 'Clinics open on <em>Sunday</em>',
      intro: `Most GP clinics close on Sundays. These clinics ${around} keep Sunday hours.`,
      title: () => `Clinics Open on Sunday in ${scope} (Klinik Buka Ahad)`,
      desc: (n) => `${n} clinics ${around} open on Sunday (klinik buka hari Ahad), with Sunday hours, phone numbers and directions.`,
      column: ['Sunday hours', (c) => rangeText(c.hours[0])],
      faqs: (cs) => [
        ['Which clinics are open on Sunday?', `${list(cs.map((c) => `${c.name} (${rangeText(c.hours[0])})`))}.`],
        ['Are clinics open on public holidays?', 'Many clinics with Sunday hours also open on public holidays, but hours can change. Please call ahead.'],
      ],
    },
    {
      slug: 'aesthetic-clinics', crumb: 'Aesthetic clinics', name: 'Aesthetic clinics in Kuala Lumpur',
      test: (c) => c.serviceKeys.includes('aesthetic'),
      eyebrow: 'Aesthetics & skin', h1: 'Aesthetic clinics in <em>Kuala Lumpur</em>',
      intro: 'Doctor-led clinics offering non-surgical aesthetic treatments such as lasers, fillers, skin treatments and body contouring.',
      title: () => 'Aesthetic Clinics in Kuala Lumpur & Petaling Jaya',
      desc: (n) => `${n} doctor-led aesthetic clinics in Kuala Lumpur and Petaling Jaya offering laser, skin, filler and body treatments. Hours, phone and directions.`,
      column: ['Weekday hours', (c) => dayHours(c, 1)],
      body: `<h2 id="choosing" style="margin-top:0">Choosing an aesthetic clinic</h2>
<ul>
<li><strong>Check the doctor.</strong> Doctors in Malaysia must be registered with the Malaysian Medical Council. You can look them up on the <a href="https://merits.mmc.gov.my/" target="_blank" rel="noopener">MeRITS register</a>.</li>
<li><strong>Start with a consultation.</strong> A good clinic assesses you first and explains the risks, recovery time and expected results before any treatment.</li>
<li><strong>Ask for a written quote.</strong> Prices depend on the treatment, the product used and the number of sessions.</li>
</ul>`,
      faqs: () => [
        ['Do I need a consultation before an aesthetic treatment?', 'Yes. A doctor should assess your skin, medical history and medicines before recommending a treatment. Most clinics book a consultation first.'],
      ],
    },
    {
      slug: 'gp-clinics', crumb: 'GP clinics', name: klangValley ? 'GP clinics in Kuala Lumpur & Selangor' : 'GP clinics in Malaysia',
      test: (c) => c.serviceKeys.includes('gp'),
      eyebrow: 'General practice', h1: klangValley ? 'GP clinics in <em>Kuala Lumpur</em> &amp; nearby' : 'GP clinics in <em>Malaysia</em>',
      intro: `General practice clinics for everyday illness: fevers, coughs, infections, minor injuries and medical certificates, across ${stateList}.`,
      title: () => (klangValley ? 'GP Clinics in Kuala Lumpur & Selangor: Hours & Phone' : 'GP Clinics in KL, Selangor & Malaysia: Hours & Phone'),
      desc: (n) => `${n} GP clinics in ${stateList}, with opening hours, phone numbers and directions.`,
      column: ['Weekday hours', (c) => dayHours(c, 1)],
      faqs: () => [
        ['Do I need an appointment to see a GP?', 'Most GP clinics accept walk-ins. Calling ahead can save waiting time, especially in the evening and at weekends.'],
        ['When should I go to an emergency department instead?', 'Call <a href="tel:999">999</a> or go to a hospital emergency department for chest pain, difficulty breathing, signs of stroke, heavy bleeding or a serious injury. See our guide on <a href="/articles/clinic-or-emergency-department/">clinic or emergency department</a>.'],
      ],
    },
    // Panel pages, from the panels each clinic lists. Counts are small, so the copy points to the official search too.
    {
      slug: 'peka-b40-clinics', crumb: 'PeKa B40 clinics', name: `PeKa B40 panel clinics in ${scope}`,
      test: (c) => hasPanel(c, 'PeKa B40 (ProtectHealth)'),
      eyebrow: 'Klinik panel PeKa B40', h1: '<em>PeKa B40</em> panel clinics',
      intro: `Clinics ${around} that list PeKa B40 (ProtectHealth) among their panels. STR recipients and their spouses aged 40 and above can get a free health screening at these clinics. Bring your MyKad, and call ahead to confirm.`,
      title: () => `PeKa B40 Panel Clinics in ${scope} (Klinik PeKa B40)`,
      desc: (n) => `${n} PeKa B40 panel clinics (klinik panel PeKa B40) ${around} for the free health screening, with opening hours, phone numbers and directions.`,
      column: ['State', stateName],
      body: `<h2 id="about-peka">About PeKa B40</h2>
<p>PeKa B40 is the Ministry of Health scheme, run by ProtectHealth, that gives STR recipients and their spouses aged 40 and above a free health screening, with blood tests for diabetes, cholesterol and kidney function. It is being renamed PeKa Sihat. Check your eligibility at <a href="https://kelayakan.pekab40.com.my/semakan-kelayakan" target="_blank" rel="noopener">kelayakan.pekab40.com.my</a>, and see the <a href="https://bms.pekab40.com.my/provider" target="_blank" rel="noopener">official provider search</a> for every panel clinic. Read our <a href="/articles/peka-b40-malaysia/">PeKa B40 guide</a> for the full list of benefits.</p>`,
      faqs: () => [
        ['Who can get a free screening at a PeKa B40 clinic?', 'Malaysians aged 40 and above who receive Sumbangan Tunai Rahmah (STR), and their registered spouses aged 40 and above. There is no need to register first; bring your MyKad.'],
        ['Do I need an appointment for PeKa B40 screening?', 'Calling ahead is a good idea, as clinics may set times for screening. The screening takes two visits: one for the check-up and tests, and one to go through your results.'],
      ],
    },
    {
      slug: 'fomema-clinics', crumb: 'FOMEMA clinics', name: `FOMEMA panel clinics in ${scope}`,
      test: (c) => hasPanel(c, 'FOMEMA'),
      eyebrow: 'Foreign worker medical exam', h1: '<em>FOMEMA</em> panel clinics',
      intro: `Clinics ${around} on the FOMEMA panel for the compulsory medical examination of foreign workers and domestic helpers. Some also have FOMEMA X-ray facilities on site.`,
      title: () => `FOMEMA Clinics in ${scope}: Hours, Phone & X-ray`,
      desc: (n) => `${n} FOMEMA panel clinics ${around} for foreign worker medical check-ups, showing which have FOMEMA X-ray on site, with hours and directions.`,
      column: ['FOMEMA X-ray', (c) => (hasPanel(c, 'FOMEMA (X-ray)') ? 'X-ray at this clinic' : 'Exam only')],
      body: `<h2 id="about-fomema">About the FOMEMA exam</h2>
<p>Employers register workers and pay on the <a href="https://portal.fomema.my/" target="_blank" rel="noopener">FOMEMA portal</a>, then choose a panel clinic. From 25 May 2026 the fee is RM226.56 for men and RM237.36 for women, including SST. The exam is needed within 30 days of arrival and every year before permit renewal. Check a clinic’s panel status on the <a href="https://fomema2u.com.my/" target="_blank" rel="noopener">FOMEMA website</a>, and read our <a href="/articles/fomema-medical-check-up/">FOMEMA guide</a> for tests, results and appeals.</p>`,
      faqs: () => [
        ['Can a worker walk in to a FOMEMA clinic?', 'The employer must register the worker and pay on the FOMEMA portal first, choosing the clinic. Then the worker attends with their passport. Calling the clinic ahead is a good idea.'],
        ['Do all FOMEMA clinics do the chest X-ray?', 'No. The table above shows which clinics list FOMEMA X-ray on site. Others refer the worker to a FOMEMA-registered X-ray facility.'],
      ],
    },
    {
      slug: 'perkeso-panel-clinics', crumb: 'PERKESO clinics', name: `PERKESO panel clinics in ${scope}`,
      test: (c) => hasPanel(c, 'PERKESO (HSP)'),
      eyebrow: 'Klinik panel PERKESO', h1: '<em>PERKESO</em> health screening clinics',
      intro: `Clinics ${around} that list PERKESO’s Health Screening Programme (HSP) among their panels. Eligible contributors aged 40 to 59 can get a free health screening here.`,
      title: () => `PERKESO Panel Clinics in ${scope} (Klinik Panel PERKESO)`,
      desc: (n) => `${n} PERKESO (SOCSO) panel clinics (klinik panel PERKESO) ${around} for the free Health Screening Programme, with hours, phone numbers and directions.`,
      column: ['State', stateName],
      body: `<h2 id="about-hsp">About PERKESO’s free health screening</h2>
<p>PERKESO’s Health Screening Programme is free for Malaysian contributors aged 40 to 59 who are active under the Invalidity Scheme with at least 12 months of contributions. Check your eligibility and book in PERKESO’s <a href="https://sehati.perkeso.gov.my/" target="_blank" rel="noopener">SEHATi</a> app or portal. See our guide to <a href="/articles/peka-b40-malaysia/">PeKa B40, mySalam and PERKESO screening</a>.</p>`,
      faqs: () => [
        ['Who can get PERKESO’s free health screening?', 'Malaysian PERKESO contributors aged 40 to 59 who are active under the Invalidity Scheme, with at least 12 months of contributions.'],
        ['How do I book a PERKESO health screening?', 'Check your eligibility and choose a panel clinic in PERKESO’s SEHATi app or portal, then call the clinic to confirm a time.'],
      ],
    },
    // Insurer and administrator (TPA) panels. People search "klinik panel AIA" etc. for a list near them; we list the
    // clinics in our directory and point to each scheme's own finder for the full list.
    {
      slug: 'aia-panel-clinics', crumb: 'AIA panel clinics', name: `AIA panel clinics in ${scope}`,
      test: (c) => hasPanel(c, 'AIA'),
      eyebrow: 'Klinik panel AIA', h1: '<em>AIA</em> panel clinics',
      intro: `Clinics ${around} that list AIA among their panels. If your AIA policy or your employer’s AIA plan covers GP visits, you can show your AIA medical card at the counter instead of paying and claiming later. Call ahead to confirm.`,
      title: () => `AIA Panel Clinics in ${scope} (Klinik Panel AIA)`,
      desc: (n) => `${n} AIA panel clinics (klinik panel AIA) ${around}, with opening hours, phone numbers, directions and the other panels each clinic accepts.`,
      column: ['Other panels', (c) => panels(c).filter((p) => p !== 'AIA').join(', ') || 'None listed'],
      body: `<h2 id="about-aia">Using an AIA panel clinic</h2>
<p>At a panel clinic, AIA members with outpatient GP cover show their AIA medical card or eMedical card and their MyKad, and the clinic bills AIA for what the plan covers. What is covered, and anything you pay yourself, depends on your policy or your employer’s plan.</p>
<p>We list only the AIA panel clinics in our directory, and AIA has many more. To see every AIA panel clinic near you, use the Panel Locator in the <a href="https://www.aia.com.my/" target="_blank" rel="noopener">My AIA app</a>. Each clinic’s panels are shown as the clinic listed them, and panels change, so call before you go.</p>`,
      faqs: () => [
        ['Do I need to pay at an AIA panel clinic?', 'If your plan covers outpatient GP visits, the clinic bills AIA for what is covered, so you usually pay only for anything your plan leaves out. Bring your AIA medical card or eMedical card and your MyKad.'],
        ['How do I find every AIA panel clinic near me?', 'Use the Panel Locator in the My AIA app. This page lists only the AIA panel clinics in our directory, so the app shows many more.'],
        ['What if a clinic doesn’t accept my AIA eMedical card?', 'Panels change, so call the clinic before you go. If a clinic turns away your eMedical card, AIA asks members to email my.aiagpnetwork@aia.com with the clinic’s name and location, the date and what happened.'],
      ],
    },
    {
      slug: 'micare-panel-clinics', crumb: 'MiCare panel clinics', name: `MiCare panel clinics in ${scope}`,
      test: (c) => hasPanel(c, 'MiCare'),
      eyebrow: 'Klinik panel MiCare', h1: '<em>MiCare</em> panel clinics',
      intro: `Clinics ${around} that list MiCare among their panels. MiCare is a third-party administrator that runs medical benefits for employers and insurers. If yours is managed by MiCare, show your medical card at the counter, and call ahead to confirm.`,
      title: () => `MiCare Panel Clinics in ${scope} (Klinik Panel MiCare)`,
      desc: (n) => `${n} MiCare panel clinics (klinik panel MiCare) ${around}, with opening hours, phone numbers, directions and the other panels each clinic accepts.`,
      column: ['Other panels', (c) => panels(c).filter((p) => p !== 'MiCare').join(', ') || 'None listed'],
      body: `<h2 id="about-micare">Using a MiCare panel clinic</h2>
<p>MiCare manages medical benefits on behalf of employers and insurers, so what you are covered for depends on your company’s or insurer’s plan. At the clinic, show the medical card you were given and your MyKad. Anything your plan doesn’t cover may be charged to you, so ask at the counter if you are unsure.</p>
<p>We list only the MiCare panel clinics in our directory. To see every clinic on your MiCare panel, use Search Provider or Provider Near Me in the MiCare MyMed app, or ask your HR team. Each clinic’s panels are shown as the clinic listed them, and panels change, so call before you go.</p>`,
      faqs: () => [
        ['What is MiCare?', 'MiCare is a Malaysian third-party administrator (TPA) and managed care company. Employers and insurers use it to run outpatient and hospital benefits for their staff or policyholders, including a network of panel clinics.'],
        ['How do I check which clinics are on my MiCare panel?', 'Use Search Provider or Provider Near Me in the MiCare MyMed app, or ask your HR team. This page lists only the MiCare panel clinics in our directory.'],
        ['Do I pay anything at a MiCare panel clinic?', 'It depends on your plan. Anything your employer or insurer doesn’t cover may be charged to you, so ask at the counter before you see the doctor.'],
      ],
    },
    {
      slug: 'health-connect-panel-clinics', crumb: 'Health Connect panel clinics', name: `Health Connect panel clinics in ${scope}`,
      test: (c) => hasPanel(c, 'Health Connect'),
      eyebrow: 'Klinik panel Health Connect', h1: '<em>Health Connect</em> panel clinics',
      intro: `Clinics ${around} that list Health Connect among their panels. Health Connect is a third-party administrator that manages employees’ outpatient medical benefits for companies. Show the medical card your employer gave you, and call ahead to confirm.`,
      title: () => `Health Connect Panel Clinics in ${scope} (Klinik Panel)`,
      desc: (n) => `${n} Health Connect panel clinics (klinik panel Health Connect) ${around}, with opening hours, phone numbers, directions and other panels accepted.`,
      column: ['Other panels', (c) => panels(c).filter((p) => p !== 'Health Connect').join(', ') || 'None listed'],
      body: `<h2 id="about-health-connect">Using a Health Connect panel clinic</h2>
<p>Health Connect runs outpatient benefits on behalf of employers, so your company decides what is covered and which clinics you can use. At the clinic, show your medical card and your MyKad. Anything outside your plan may be charged to you.</p>
<p>We list only the Health Connect panel clinics in our directory. For the full panel, ask your HR team or see the <a href="https://www.hcsb.com.my/" target="_blank" rel="noopener">Health Connect website</a>. Each clinic’s panels are shown as the clinic listed them, and panels change, so call before you go.</p>`,
      faqs: () => [
        ['What is Health Connect?', 'Health Connect Sdn Bhd is a Malaysian third-party administrator (TPA), based in Petaling Jaya, that manages employees’ outpatient medical benefits on behalf of companies.'],
        ['How do I know if I can use a Health Connect panel clinic?', 'Your employer chooses who runs your outpatient benefits. If it is Health Connect, your HR team can confirm what you are entitled to and which clinics you can use.'],
      ],
    },
    // Batch 2 (Dec 2026). Facts from healthmetrics.com, the HealthMetrics app listing and compumed.com.my.
    {
      slug: 'healthmetrics-panel-clinics', crumb: 'HealthMetrics panel clinics', name: `HealthMetrics panel clinics in ${scope}`,
      test: (c) => hasPanel(c, 'HealthMetrics'),
      eyebrow: 'Klinik panel HealthMetrics', h1: '<em>HealthMetrics</em> panel clinics',
      intro: `Clinics ${around} that list HealthMetrics among their panels. HealthMetrics runs health benefits for employers through its app, which staff also use to verify themselves at a panel clinic. Call ahead to confirm.`,
      title: () => `HealthMetrics Panel Clinics in ${scope} (Klinik Panel)`,
      desc: (n) => `${n} HealthMetrics panel clinics (klinik panel HealthMetrics) ${around}, with opening hours, phone numbers, directions and other panels accepted.`,
      column: ['Other panels', (c) => panels(c).filter((p) => p !== 'HealthMetrics').join(', ') || 'None listed'],
      body: `<h2 id="about-healthmetrics">Using a HealthMetrics panel clinic</h2>
<p>HealthMetrics manages health benefits on behalf of employers, so your company decides what is covered and which clinics you can use. At a panel clinic you verify your identity with the HealthMetrics app, which also shows your benefit limits and the charges and MC the clinic gives you. Anything outside your plan may be charged to you.</p>
<p>We list only the HealthMetrics panel clinics in our directory. To find every clinic on your company’s panel, search for the nearest panel provider in the HealthMetrics app, or use the clinic finder on the <a href="https://healthmetrics.com/" target="_blank" rel="noopener">HealthMetrics website</a>, which asks for your IC number so it can match your company’s plan. Each clinic’s panels are shown as the clinic listed them, and panels change, so call before you go.</p>`,
      faqs: () => [
        ['What is HealthMetrics?', 'HealthMetrics Sdn Bhd is a Malaysian company that runs health benefits for employers. Staff use the HealthMetrics app to check their coverage, find panel clinics and verify their identity at the clinic.'],
        ['How do I find a HealthMetrics panel clinic near me?', 'Search for the nearest panel provider in the HealthMetrics app, or use the clinic finder on the HealthMetrics website with your IC number. This page lists only the HealthMetrics panel clinics in our directory.'],
        ['Who do I contact about my HealthMetrics benefits?', 'Your HR team, or HealthMetrics support in Malaysia at corp-support@healthmetrics.com or +60 16 699 9464.'],
      ],
    },
    {
      slug: 'compumed-panel-clinics', crumb: 'CompuMed panel clinics', name: `CompuMed panel clinics in ${scope}`,
      test: (c) => hasPanel(c, 'Compumed'),
      eyebrow: 'Klinik panel CompuMed', h1: '<em>CompuMed</em> panel clinics',
      intro: `Clinics ${around} that list CompuMed among their panels. CompuMed is a third-party administrator that runs medical benefits for insurers and companies. Show the medical card or details you were given, and call ahead to confirm.`,
      title: () => `CompuMed Panel Clinics in ${scope} (Klinik Panel CompuMed)`,
      desc: (n) => `${n} CompuMed panel clinics (klinik panel CompuMed) ${around}, with opening hours, phone numbers, directions and the other panels each clinic accepts.`,
      column: ['Other panels', (c) => panels(c).filter((p) => p !== 'Compumed').join(', ') || 'None listed'],
      body: `<h2 id="about-compumed">Using a CompuMed panel clinic</h2>
<p>CompuMed administers medical benefits on behalf of insurance companies and employers, so your insurer or company decides what is covered. At the clinic, show the medical card or details you were given, and ask at the counter if you aren’t sure what your plan covers. Anything outside it may be charged to you.</p>
<p>We list only the CompuMed panel clinics in our directory. CompuMed’s website has no public clinic finder, so for your full panel ask your HR team or insurer, or contact <a href="https://compumed.com.my/" target="_blank" rel="noopener">CompuMed</a> on 03-2089 3888. Each clinic’s panels are shown as the clinic listed them, and panels change, so call before you go.</p>`,
      faqs: () => [
        ['What is CompuMed?', 'CompuMed Services Sdn Bhd is a third-party administrator (TPA) based in Kuala Lumpur and part of the Sumitomo Corporation Group. It runs medical benefits for insurance and corporate clients, with more than 300,000 members.'],
        ['How do I check which clinics are on my CompuMed panel?', 'Ask your HR team or insurer, or contact CompuMed on 03-2089 3888. This page lists only the CompuMed panel clinics in our directory.'],
        ['Do I pay anything at a CompuMed panel clinic?', 'It depends on your plan. Anything your insurer or employer doesn’t cover may be charged to you, so ask at the counter before you see the doctor.'],
      ],
    },
  ];
  // Town pages for places outside Kuala Lumpur with several clinics, e.g. Petaling Jaya.
  // A town with an area page of the same name (e.g. Ampang, Kajang) uses the area page instead.
  const towns = [...new Set(clinics.map((c) => c.locality))].filter((t) => t !== 'Kuala Lumpur' && !areas.some((a) => a.slug === slugify(t)));
  for (const t of towns) {
    const st = clinics.find((c) => c.locality === t).state;
    const stName = st === 'Pulau Pinang' ? 'Penang' : st;
    SERVICES.push({
      slug: slugify(t), crumb: t, name: `Clinics in ${t}`,
      test: (c) => c.locality === t,
      eyebrow: esc(stName), h1: `Clinics in <em>${esc(t)}</em>`,
      intro: `Clinics in ${t}, with opening hours, phone numbers and directions.`,
      title: () => placeTitle(t, t),
      desc: () => `Clinics in ${t}${st === t ? '' : `, ${stName}`}: ${list(clinics.filter((c) => c.locality === t).map((c) => c.name))}. Opening hours, phone numbers and directions.`,
      column: ['Area', (c) => c.areaLabel],
      faqs: (cs) => placeFaqs(t, cs, cs),
    });
  }

  const services = SERVICES.map((s) => ({ ...s, clinics: clinics.filter(s.test) })).filter((s) => s.clinics.length >= MIN_CLINICS && !taken.has(s.slug));
  services.forEach((s) => claim(s.slug, 'service page'));
  claim('near-me', 'near-me page');
  const serviceLinks = [['/clinics/near-me/', 'Clinics near me'], ...services.map((s) => [`/clinics/${s.slug}/`, s.crumb])];
  LAYOUT.services = serviceLinks; // footer links on every page, including these

  // ---- network pages
  const nets = [...new Map(clinics.filter((c) => c.network).map((c) => [c.network.name, c.network])).values()]
    .map((n) => ({ n, slug: slugify(n.name), clinics: clinics.filter((c) => c.network?.name === n.name) }))
    .filter((x) => x.clinics.length >= MIN_CLINICS);
  nets.forEach((x) => claim(x.slug, 'network page'));
  const networkLinks = nets.map((x) => [`/clinics/${x.slug}/`, `${x.n.name} ${(x.n.unit || [, "branches"])[1]}`]);
  const areaLinks = areas.map((a) => [a.href, a.label]);
  areas.forEach((a) => claim(a.slug, 'area page'));

  // ---- area pages
  for (const a of areas) {
    const info = AREA_INFO[a.slug] || {};
    const here = a.clinics;
    const nearby = nearestClinics(a.geo, clinics, { exclude: (c) => c.areaSlug === a.slug, max: 4, within: 6, min: 2 });
    const pool = [...here, ...nearby.filter((r) => r.km <= 6).map((r) => r.c)];
    const svc = [...new Set(here.flatMap((c) => c.services.map((s) => s.name)))];
    const where = `${a.label}${a.locality && a.locality !== a.label ? `, ${a.locality}` : ''}`;
    const faqs = placeFaqs(a.label, here, pool, info);
    const title = info.title || placeTitle(a.label, where);
    const p = {
      slug: a.slug, crumb: a.label, name: `Clinics in ${where}`, place: where, geo: a.geo, region: a.region,
      mapQuery: `${a.label}, ${a.locality}, Malaysia`,
      eyebrow: `${esc(a.locality)} &middot; Neighbourhood guide`,
      h1: `Clinics in <em>${esc(a.label)}</em>`,
      intro: `${esc(info.intro || `Clinics in ${where}.`)} We list ${plural(here.length, 'clinic')} here, with opening hours, phone numbers and directions.`,
      facts: [
        plural(here.length, 'clinic') + ' listed',
        `${plural(here.filter((c) => weekendDays(c).length).length, 'clinic')} open at weekends`,
        svc.length ? `Services: ${esc(svc.slice(0, 3).join(', '))}${svc.length > 3 ? '…' : ''}` : '',
      ].filter(Boolean),
      listHeading: `Clinics in ${esc(a.label)}`,
      body: (info.transit ? `<h2 id="getting-there" style="margin-top:0">Getting there</h2><p>${esc(info.transit)}</p>
` : '') + hoursTable(here, !info.transit) + publicSection(a.label, info) + sourcesNote(info),
      faqs, nearby, nearbyHeading: `Other clinics near ${esc(a.label)}`,
      clinics: here, minConfirmed: 1, checked, where: `in ${esc(a.label)}`, topics,
      title: cut(title, 60),
      desc: info.desc || cut(`Clinics in ${where}: ${list(here.map((c) => c.name))}. Opening hours, phone numbers and directions, plus ${plural(nearby.length, 'other clinic')} nearby.${here.length === 1 ? ` Updated ${checked.replace(/^\d+ /, '')}.` : ''}`, 155),
      links: [['Nearby areas', nearby.map(({ c }) => [`/clinics/${c.areaSlug}/`, c.areaLabel]).filter((l, i, all) => all.findIndex((x) => x[0] === l[0]) === i)], ['Browse by need', serviceLinks], ['Health guides', guideLinks(articles, here.every((c) => c.serviceKeys.includes('aesthetic')))]],
    };
    page(p);
    out.areas.push({ noindex: p.noindex, slug: a.slug, url: `/clinics/${a.slug}/`, title: p.name, desc: p.desc, image: here[0].image, keywords: [a.label, a.locality, ...here.flatMap((c) => c.areaServed)].join(' ') });
  }

  // ---- service pages
  const bodyOf = (s, cs) => (typeof s.body === 'function' ? s.body(cs) : s.body);
  for (const s of services) {
    const cs = s.clinics;
    const table = s.column ? `<h2 id="table" style="margin-top:0">${esc(s.column[0])} at a glance</h2>
<div class="table-wrap"><table><thead><tr><th>Clinic</th><th>Area</th><th>${esc(s.column[0])}</th></tr></thead><tbody>
${cs.map((c) => `<tr><td><a href="/clinics/${c.slug}/">${esc(c.name)}</a></td><td><a href="/clinics/${c.areaSlug}/">${esc(c.areaLabel)}</a></td><td>${esc(s.column[1](c))}</td></tr>`).join('\n')}
</tbody></table></div>` : '';
    const p = {
      slug: s.slug, crumb: s.crumb, name: s.name, place: scope,
      eyebrow: s.eyebrow, h1: s.h1, intro: s.intro,
      facts: [plural(cs.length, 'clinic') + ' listed', `${plural(new Set(cs.map((c) => c.areaSlug)).size, 'area')}`, `${plural(cs.filter((c) => c.state === 'Kuala Lumpur').length, 'clinic')} in Kuala Lumpur`],
      listHeading: esc(s.name.replace(/ in (Kuala Lumpur|Malaysia).*$/, '')),
      // the first heading on the page gets no top margin
      body: table + (s.body ? (table ? bodyOf(s, cs).replace(' style="margin-top:0"', '') : bodyOf(s, cs)) : ''),
      faqs: s.faqs(cs), clinics: cs, checked, where: 'that fits this list', topics,
      title: cut(s.title(cs.length), 60), desc: cut(s.desc(cs.length), 155),
      links: [['Browse by area', [...new Map(cs.map((c) => [c.areaSlug, [`/clinics/${c.areaSlug}/`, c.areaLabel]])).values()]], ['Browse by need', serviceLinks.filter(([h]) => h !== `/clinics/${s.slug}/`)], ['Health guides', guideLinks(articles, s.slug === 'aesthetic-clinics')]],
    };
    page(p);
    out.services.push({ noindex: p.noindex, slug: s.slug, url: `/clinics/${s.slug}/`, label: s.crumb, title: p.name, desc: p.desc, image: cs[0].image, keywords: s.crumb });
  }

  // ---- network pages
  for (const { n, slug, clinics: cs } of nets) {
    const [one, many] = n.unit || ['branch', 'branches']; // government clinics are "clinics", chains have "branches"
    const Many = many[0].toUpperCase() + many.slice(1), One = one[0].toUpperCase() + one.slice(1);
    const p = {
      slug, crumb: `${n.name} ${many}`, name: `${n.name} ${many}`, place: 'Kuala Lumpur',
      eyebrow: 'Clinic network', h1: `<em>${esc(n.name)}</em> ${many}`,
      intro: n.blurb ? n.blurb.replace(/<[^>]+>/g, '') : `All ${n.name} ${many} we list, with opening hours and directions.`,
      facts: [plural(cs.length, one, many) + ' listed', `${plural(new Set(cs.map((c) => c.locality)).size, 'town')}`, `${plural(cs.filter((c) => weekendDays(c).length).length, one, many)} open at weekends`],
      listHeading: `All ${esc(n.name)} ${many}`,
      body: `<h2 id="table" style="margin-top:0">${One} hours at a glance</h2>
<div class="table-wrap"><table><thead><tr><th>${One}</th><th>Area</th><th>Weekdays</th><th>Weekend</th></tr></thead><tbody>
${cs.map((c) => `<tr><td><a href="/clinics/${c.slug}/">${esc(c.name)}</a></td><td><a href="/clinics/${c.areaSlug}/">${esc(c.areaLabel)}</a></td><td>${esc(dayHours(c, 1))}</td><td>${esc(weekendDays(c).length ? weekendDays(c).map((d) => `${DAYS[d].slice(0, 3)} ${rangeText(c.hours[d])}`).join('; ') : 'Closed')}</td></tr>`).join('\n')}
</tbody></table></div>${n.url ? `<p><a href="${n.url}" target="_blank" rel="noopener">Visit the ${esc(n.name)} website</a></p>` : ''}`,
      faqs: [[`How many ${n.name} ${many} are there?`, `We list ${plural(cs.length, one, many)}: ${list(cs.map((c) => `${esc(c.name)} (${esc(c.areaLabel)})`))}.`]],
      clinics: cs, checked, where: `in the ${esc(n.name)} network`, topics,
      title: cut(`${n.name} ${Many}: Locations, Hours & Phone`, 60),
      desc: cut(`All ${cs.length} ${n.name} ${many} in ${list([...new Set(cs.map((c) => (c.state === 'Pulau Pinang' ? 'Penang' : c.state)))])}, with addresses, opening hours, phone numbers and directions for each.`, 155),
      links: [[`${One} areas`, [...new Map(cs.map((c) => [c.areaSlug, [`/clinics/${c.areaSlug}/`, c.areaLabel]])).values()]], ['Browse by need', serviceLinks], ['Health guides', guideLinks(articles, cs.every((c) => c.serviceKeys.includes('aesthetic')))]],
    };
    page(p);
    out.networks.push({ noindex: p.noindex, slug, url: `/clinics/${slug}/`, label: n.name, title: p.name, desc: p.desc, image: cs[0].image, keywords: n.name });
  }

  // ---- "near me" page: every clinic, sorted by distance in the browser when the visitor allows it
  {
    const p = {
      slug: 'near-me', crumb: 'Clinics near me', name: 'Clinics near me', place: scope,
      eyebrow: 'Klinik terdekat', h1: 'Find a clinic <em>near you</em>',
      intro: `Allow your location and we’ll sort the ${clinics.length} clinics we list ${around} by distance, nearest first, showing which are open now. Your location stays on your device.`,
      cta: `<div class="near-hero"><button type="button" class="btn" data-near-me hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"></path><circle cx="12" cy="9" r="2.5"></circle></svg>Use my location</button><a class="btn btn--ghost" href="/clinics/">Search by area or postcode</a></div>`,
      facts: [plural(clinics.length, 'clinic') + ' listed', `${plural(services.find((s) => s.slug === 'open-24-hours')?.clinics.length || 0, 'clinic')} open 24 hours`, `${plural(clinics.filter((c) => weekendDays(c).length).length, 'clinic')} open at weekends`],
      listHeading: 'Clinics nearest to you',
      body: `<h2 id="how" style="margin-top:0">How “near me” works</h2>
<ul>
<li><strong>Tap “Use my location”</strong> and allow location access when your browser asks. The list is re-ordered with the nearest clinic first, and each card shows the straight-line distance.</li>
<li><strong>Turn on “Open now”</strong> to see only clinics open at this moment, using Malaysia time.</li>
<li><strong>Your location stays private.</strong> It is used in your browser only to sort the list, and is not sent to us or stored. See our <a href="/privacy/">privacy notice</a>.</li>
<li><strong>Prefer not to share your location?</strong> <a href="/clinics/">Search all clinics</a> by area, postcode or service instead.</li>
</ul>
<p>Need a clinic in the middle of the night? See our <a href="/clinics/open-24-hours/">24-hour clinics</a>. For chest pain, difficulty breathing, signs of stroke or heavy bleeding, don’t wait for a clinic: call <a href="tel:999">999</a> or go to the nearest emergency department.</p>`,
      faqs: [
        ['How do I find the nearest clinic to me?', 'Tap “Use my location” on this page and allow location access. The clinics we list are sorted by distance, nearest first, and you can turn on “Open now” to see only clinics that are open.'],
        ['Is my location stored?', 'No. Your browser shares your position with this page only after you allow it, and it is used on your device to sort the list. It is not sent to us or saved.'],
        ['Why is the nearest clinic still far away?', `We list ${clinics.length} clinics so far, mostly in Kuala Lumpur and Selangor, and are adding more. If we don’t list a clinic near you yet, your nearest Klinik Kesihatan or GP may not appear here.`],
        ['Should I go to a clinic or an emergency department?', 'A clinic can treat everyday illness and minor injuries. For chest pain, difficulty breathing, signs of stroke, heavy bleeding or a serious injury, call <a href="tel:999">999</a> or go to an emergency department. See our guide on <a href="/articles/clinic-or-emergency-department/">clinic or emergency department</a>.'],
      ],
      clinics, checked, where: 'near you', topics,
      title: 'Clinic Near Me: Find the Nearest Klinik Open Now',
      desc: cut(`Find a clinic near you (klinik terdekat): sort ${clinics.length} clinics ${around} by distance, see which are open now, and get hours, phone numbers and directions.`, 155),
      links: [['Browse by need', serviceLinks.filter(([h]) => h !== '/clinics/near-me/')], ['Browse by area', areaLinks], ['Health guides', guideLinks(articles, false)]],
    };
    page(p);
    out.services.unshift({ noindex: p.noindex, slug: p.slug, url: '/clinics/near-me/', label: p.crumb, title: p.name, desc: p.desc, image: clinics[0].image, keywords: 'near me nearest clinic klinik terdekat berdekatan open now' });
  }

  out.serviceLinks = serviceLinks;
  out.networkLinks = networkLinks;
  out.areaLinks = areaLinks;
  return out;
}
