// Articles published 27 October 2026 (newest first). Same rules as articles-2026-10.mjs:
// education only, no brand promotion, no prices next to medicine or vaccine brand names, and
// the "where to go" section links to directory pages rather than naming clinics (MAB 3.4.3).
const PUB = '2026-10-27';
const AUTHOR = 'HealthcareDirectory.my Editorial Team';
const figure = (name, alt, cap) => `<figure>{{img:${name}|${alt}}}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;

export const OCT_2026_C = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'budget-2027-health-malaysia',
    title: 'Budget 2027 and your health: what changes for patients in Kuala Lumpur',
    crumb: 'Budget 2027 and your health',
    desc: 'What Budget 2027 means for patients: MediAsas, help with medical bills, free screening, shorter waits, elderly care, KL daycare centres and tax relief.',
    excerpt: 'Budget 2027 gives the Health Ministry RM47.7 billion. For patients in KL, the main changes are MediAsas insurance from January, more help with medical bills, free thalassaemia screening for carriers’ families, new senior daycare centres and wider tax relief.',
    standfirst: 'Budget 2027 gives the Health Ministry RM47.7 billion, up from RM46.5 billion this year. Most of the headlines are about doctors’ posts and hospital repairs, but several measures change what patients, carers and taxpayers in Kuala Lumpur pay and get.',
    cat: 'guides', catLabel: 'Guides', published: PUB, modified: '2026-12-08', author: AUTHOR, news: true, medical: false,
    image: 'stethoscope-desk', imageAlt: 'A stethoscope hanging from a shelf in a clinic',
    keyPoints: [
      'The Health Ministry’s budget rises to RM47.7 billion in 2027, up from RM46.5 billion.',
      'MediAsas, an affordable basic medical insurance plan, launches in January 2027, and EPF members under 55 can pay for it from Akaun Sejahtera.',
      'The Medical Assistance Fund for people who can’t afford treatment grows from RM40 million to RM60 million, and PeKa B40 continues with RM80 million.',
      'Free thalassaemia screening is extended to the husbands and children of carriers.',
      'Two DBKL buildings in Taman Desa and Cheras will become senior daycare centres, and service tax on elderly care falls from 8% to 6%.',
      'The Madani Medical Scheme for minor illnesses at private GP clinics has no allocation in the 2027 estimates.',
    ],
    sections: [
      { id: 'at-a-glance', h: 'Budget 2027 health measures at a glance', tocLabel: 'At a glance', html: `<p>Budget 2027 was tabled on 9 October 2026. These measures are the ones most likely to affect patients and families:</p>
<div class="table-wrap"><table>
<thead><tr><th>Measure</th><th>What it means for you</th></tr></thead>
<tbody>
<tr><td>MediAsas</td><td>Basic medical insurance or takaful from January 2027, payable from EPF Akaun Sejahtera</td></tr>
<tr><td>Medical Assistance Fund</td><td>RM60 million (from RM40 million) for patients who can’t afford treatment</td></tr>
<tr><td>PeKa B40</td><td>RM80 million for free screening and treatment support for STR recipients aged 40+</td></tr>
<tr><td>Thalassaemia screening</td><td>Free for husbands and children of carriers</td></tr>
<tr><td>Outsourcing to private hospitals</td><td>RM200 million to send government patients to other facilities and shorten waits</td></tr>
<tr><td>Private hospital bills</td><td>Standard, transparent charge categories from 2027</td></tr>
<tr><td>Elderly care</td><td>Service tax cut from 8% to 6%; two new senior daycare centres in KL</td></tr>
<tr><td>Tax relief</td><td>Medical relief extended to postnatal care; parents’ relief covers all care costs</td></tr>
</tbody></table></div>
<p>Most take effect in 2027, and the tax changes still need to pass in the Finance Bill.</p>` },
      { id: 'paying', h: 'Help with paying for treatment', tocLabel: 'Help with bills', html: `<ul>
<li>The Medical Assistance Fund (Tabung Bantuan Perubatan) rises from RM40 million to RM60 million. It helps patients at government hospitals who can’t afford treatment or medical devices, and the hospital’s medical social work unit can tell you how to apply.</li>
<li>PeKa B40 gets RM80 million, the same as in 2026. Sumbangan Tunai Rahmah (STR) recipients aged 40 and above, and their spouses, get free health screening, help with medical devices, and incentives to complete cancer treatment, with no need to apply.</li>
<li>MySalam, the free takaful protection scheme for lower-income Malaysians, continues in 2027.</li>
<li>The monthly aid for bedridden persons with disabilities and chronically ill patients rises from RM500 to RM600.</li>
</ul>
<div class="box box--pink" role="note"><span class="box__title">The Madani Medical Scheme</span><p style="font-size:16px;line-height:1.6">The Madani Medical Scheme (Skim Perubatan Madani) subsidised visits to private GP clinics for minor illnesses such as fever, diarrhoea and headaches for lower-income Malaysians. Its funding was halved to RM50 million in 2026, and CodeBlue reports it has no allocation in the Health Ministry’s 2027 estimates. The government hasn’t announced an end date, so if you rely on the scheme, ask your clinic whether it still accepts it. Government health clinics (Klinik Kesihatan) are still a low-cost option for minor illnesses.</p></div>` },
      { id: 'insurance', h: 'MediAsas and private hospital bills', tocLabel: 'Insurance and bills', html: `<p><strong>MediAsas</strong> is a basic medical insurance and takaful plan that launches in <strong>January 2027</strong>. It is meant to be affordable for people who have no medical cover or have dropped a plan they could no longer pay for. Under Budget 2027:</p>
<ul>
<li>EPF members <strong>under 55</strong> can pay MediAsas premiums from their <strong>Akaun Sejahtera</strong>.</li>
<li>Companies with fewer than 75 staff get a <strong>RM200 subsidy</strong> for each employee’s first-year premium, for up to 50 employees, and about 200,000 workers are expected to benefit.</li>
<li>Hospitals will be paid by diagnosis and type of treatment (Diagnosis Related Groups), which aims to make costs more predictable.</li>
</ul>
<p>Separately, from 2027 <strong>private hospitals must use standard, transparent charge categories</strong> on their bills, so patients can see and compare what they are paying for.</p>
<p>Our full guide, <a href="/articles/mediasas-malaysia/">MediAsas explained: cover, premiums and who it suits</a>, has the details.</p>` },
      { id: 'waiting', h: 'Shorter waits at government hospitals', tocLabel: 'Waiting times', html: `<ul>
<li>The allocation for sending government patients to other facilities rises to RM200 million. It now covers private facilities, including operating theatres, as well as expanded newborn screening, prenatal genetic tests and rehabilitation.</li>
<li>Retired government specialists and private specialists can work sessions at government hospitals on more flexible terms and for longer.</li>
<li>More than 9,000 contract doctors will be offered permanent posts in 2027, and the monthly incentive for about 47,000 nurses and paramedics with post-basic training doubles from RM100 to RM200.</li>
<li>More than RM770 million goes to medical equipment, including 400 new ambulances and upgraded haemodialysis facilities.</li>
</ul>
<p>In 2025, only about a third of the most urgent emergency calls were reached within the 15-minute target. In an emergency, always call <a href="tel:999">999</a>. If you aren’t sure whether you need an ambulance, our guide to <a href="/articles/clinic-or-emergency-department/">clinic or emergency department</a> can help.</p>` },
      { id: 'screening', h: 'Screening, fertility and vaccines', tocLabel: 'Screening and vaccines', html: `<ul>
<li>Free thalassaemia screening at Ministry of Health facilities is extended to the <strong>husbands and children of carriers</strong>. Thalassaemia is an inherited blood disorder. When both parents are carriers, each pregnancy has a 1 in 4 chance of a child with thalassaemia major, who needs lifelong blood transfusions, so screening helps couples know their risk. Our <a href="/articles/thalassaemia-screening-malaysia/">thalassaemia screening guide</a> explains the test.</li>
<li>Under the BuAi fertility programme, LPPKN will subsidise intrauterine insemination for 2,000 couples and provide men’s wellness services for 42,000 people.</li>
<li>The school HPV programme for about 230,000 Year 6 girls moves to a vaccine that covers nine HPV types instead of two. Our <a href="/articles/hpv-vaccine-malaysia/">HPV vaccine guide</a> has more.</li>
<li>Commercial vehicle drivers get PERKESO health screening vouchers worth up to RM30.</li>
<li>Screening and mobile clinics for lower-income, vulnerable and rural communities will be run by 10 university teaching hospitals.</li>
</ul>
<p>For free screening you can use now, see <a href="/articles/free-health-screening-malaysia/">free health screening in Malaysia 2026</a>.</p>` },
      { id: 'elderly', h: 'Elderly care', html: `<ul>
<li>Service tax on elderly care falls from 8% to 6% from 1 January 2027, and care fees of up to RM96,000 a year are fully exempt from service tax.</li>
<li>Two DBKL buildings in Kuala Lumpur, at the Anjung Kelana homeless transformation centre in Taman Desa and the Cheras temporary market, will become senior daycare centres. Opening dates haven’t been announced.</li>
<li>KL gets 22 km of covered walkways, including links from homes to clinics, and buggies for older visitors at Tugu Negara, the Perdana Botanical Gardens and Carcosa.</li>
<li>Bantuan Warga Emas gets RM1.3 billion for about 200,000 recipients, and a Senior Citizens Bill is planned.</li>
</ul>
${figure('caregiver-wheelchair', 'A carer pushing an older man in a wheelchair outdoors', 'Budget 2027 extends tax relief to all care costs for parents and grandparents, not only medical bills.')}` },
      { id: 'kl', h: 'What it means for Kuala Lumpur', tocLabel: 'Kuala Lumpur', html: `<p>None of the four new health facilities named in the budget speech are in Kuala Lumpur: they are in Johor, Kuching, Gerik and Rembau. For KL residents, the most visible changes are likely to be these:</p>
<ul>
<li>Hospital Kuala Lumpur (HKL) is one of 16 hospitals rolling out a full Hospital Information System in 2027, with RM200 million for the initiative. HKL’s director said the aim is a fully computerised hospital, so patients don’t have to repeat their medical history at every stage of care. Lift replacement is under way, and electrical and IT upgrades are planned.</li>
<li>A separate RM1 billion investment by the Malaysian Communications and Multimedia Commission (MCMC) will link electronic records across 150 hospitals and 2,488 health clinics under a “one person, one record” approach, with telehealth services.</li>
<li>RM1.2 billion goes to maintaining public hospitals and clinics nationwide, including new air-conditioning at 600 Ministry of Health clinic facilities.</li>
<li>The two senior daycare centres in Taman Desa and Cheras, and the new covered walkways, are in KL.</li>
</ul>` },
      { id: 'tax', h: 'Tax relief changes for 2027', tocLabel: 'Tax relief', html: `<p>These apply from the 2027 year of assessment, once the Finance Bill is passed:</p>
<ul>
<li>Medical expenses relief is extended to <strong>postnatal care</strong>. News reports say the overall limit stays at RM10,000, with postnatal care capped at RM3,000 within it. Vaccinations, health screening, dental treatment and fertility treatment are still claimable.</li>
<li>Relief for parents and grandparents now covers all care expenses, not only medical treatment.</li>
<li>Individual relief rises from RM9,000 to RM12,000.</li>
</ul>
<p>Keep receipts for medical, screening, vaccination and care expenses, and check the final rules with LHDN before filing.</p>` },
      { id: 'what-to-do', h: 'What you can do now', tocLabel: 'What to do now', html: `<ol>
<li>If you are 40 or over, check whether you qualify for free screening through PeKa B40 or PERKESO, and book it before the year ends.</li>
<li>If you have no medical insurance or are struggling with premiums, compare your current plan with MediAsas when insurers publish prices. Don’t cancel an existing policy until new cover is in place.</li>
<li>If thalassaemia runs in your family, ask your Klinik Kesihatan about free screening for your spouse and children.</li>
<li>If you care for an older parent, keep receipts for care costs, which you can claim under the expanded relief from 2027.</li>
</ol>` },
    ],
    clinicsMode: 'directory',
    clinicsHeading: 'Find a clinic near you',
    clinicsTocLabel: 'Find a clinic',
    clinicsIntro: 'GP clinics can do health screening, explain your results and refer you to a specialist. Our directory lists GP clinics across Kuala Lumpur, Selangor and other states, with opening hours and directions.',
    clinicLinks: [['/clinics/gp-clinics/', 'GP clinics'], ['/clinics/cheras/', 'Clinics in Cheras'], ['/clinics/open-saturday/', 'Clinics open on Saturday'], ['/clinics/open-24-hours/', '24-hour clinics']],
    faqs: [
      ['How much does the Health Ministry get in Budget 2027?', 'RM47.7 billion, up from about RM46.5 billion in 2026, an increase of RM1.18 billion.'],
      ['When does MediAsas start?', 'In January 2027. EPF members under 55 can pay the premiums from their Akaun Sejahtera, and small companies get a RM200 subsidy per employee for the first year.'],
      ['Who can get free thalassaemia screening under Budget 2027?', 'Free screening at Ministry of Health facilities is extended to the husbands and children of thalassaemia carriers. Ask at your nearest Klinik Kesihatan.'],
      ['Is the Madani Medical Scheme continuing in 2027?', 'CodeBlue reports that it has no allocation in the Health Ministry’s 2027 estimates, after its funding was halved in 2026. No end date has been announced, so check with your clinic.'],
      ['Are there new senior daycare centres in Kuala Lumpur?', 'Yes. Two DBKL buildings, in Taman Desa and at the Cheras temporary market, will become senior daycare centres. Opening dates haven’t been announced.'],
      ['What medical tax relief changes in 2027?', 'Medical expenses relief is extended to postnatal care, and parents’ relief covers all care expenses, not only medical bills. Both still need to pass in the Finance Bill.'],
    ],
    sources: [
      ['Ministry of Finance — Budget 2027 speech (9 Oct 2026)', 'https://belanjawan.mof.gov.my/pdf/belanjawan2027/ucapan/ub27.pdf'],
      ['Ministry of Finance — Budget 2027 summary (Touchpoint)', 'https://belanjawan.mof.gov.my/pdf/belanjawan2027/ucapan/touchpoint-budget-bm.pdf'],
      ['Bernama — Health Ministry gets RM47.7 bln to strengthen healthcare services (9 Oct 2026)', 'https://www.bernama.com/en/general/news.php?id=2617970'],
      ['Bernama — Budget 2027: nine new health facilities, RM1.2 bln for upgrades (9 Oct 2026)', 'https://www.bernama.com/en/general/news.php?id=2617726'],
      ['The Star — Budget 2027: nine new health facilities, RM1.2bil for upgrades (9 Oct 2026)', 'https://www.thestar.com.my/news/nation/2026/10/09/budget-2027-nine-new-health-facilities-rm12bil-for-upgrades'],
      ['CodeBlue — Government abolishes Madani Medical Scheme under Budget 2027 (9 Oct 2026)', 'https://codeblue.galencentre.org/2026/10/government-abolishes-madani-medical-scheme-under-budget-2027/'],
      ['CodeBlue — Budget 2027: RM200 MediAsas premium subsidies for 200,000 workers (Oct 2026)', 'https://codeblue.galencentre.org/2026/10/budget-2027-rm200-mediasas-premium-subsidies-for-200000-workers-in-first-year/'],
      ['Bernama — HKL plans facility upgrades and digital health system (10 Oct 2026)', 'https://bernama.com/en/general/news.php?id=2618163'],
      ['RinggitPlus — Budget 2027: what changes for your money in 2027', 'https://ringgitplus.com/en/blog/budget-2027/budget-2027-what-changes-for-your-money-in-2027.html'],
      ['SAYS — All the healthcare reforms proposed under Budget 2027', 'https://says.com/my/news/list-all-healthcare-reforms-proposed-budget-2027-benefit-you'],
    ],
    related: ['peka-b40-malaysia', 'mediasas-malaysia', 'free-health-screening-malaysia'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'mediasas-malaysia',
    title: 'MediAsas explained: Malaysia’s basic medical insurance plan from January 2027',
    crumb: 'MediAsas explained',
    desc: 'MediAsas launches in January 2027. Teras vs Fleksi, annual limits, deductibles, what’s covered and excluded, premiums, EPF Akaun Sejahtera and who it suits.',
    excerpt: 'MediAsas is a basic medical insurance and takaful plan launching in January 2027, in two versions: Teras for people with no other cover, and Fleksi to top up employer cover. It excludes pre-existing conditions, and the government has indicated premiums of about RM60 to RM550 a month.',
    standfirst: 'After years of steep medical insurance price rises, MediAsas is meant to give Malaysians a simpler, more affordable plan for hospital bills. It launches in January 2027, with the same benefits at every provider. Final prices aren’t out yet, and if you already have a plan, don’t cancel it before comparing.',
    cat: 'guides', catLabel: 'Guides', published: PUB, modified: '2026-12-08', author: AUTHOR, news: true, medical: false,
    image: 'doctor-tablet', imageAlt: 'A doctor reading patient records on a tablet',
    keyPoints: [
      'MediAsas is a standardised basic medical insurance and takaful plan backed by Bank Negara Malaysia and the Ministry of Finance. It launches nationwide in January 2027.',
      'There are two versions. Teras has an annual limit of RM100,000 (RM150,000 from age 60) and a small deductible. Fleksi has a RM300,000 limit and a RM10,000 deductible, and is meant to top up employer cover.',
      'It is voluntary and fully underwritten, so pre-existing conditions aren’t covered, and there are 35 main exclusions.',
      'Final premiums haven’t been published, but the government has indicated about RM60 to RM550 a month, depending on age.',
      'EPF members under 55 can pay premiums from Akaun Sejahtera. Don’t cancel an existing plan until new cover is in place.',
    ],
    sections: [
      { id: 'why', h: 'Why MediAsas was created', tocLabel: 'Why it exists', html: `<p>Medical costs in Malaysia rose about 15% in 2024, and many insurers raised premiums sharply. Bank Negara Malaysia (BNM) stepped in with interim measures in December 2024, asking insurers to spread increases over at least three years. Even so, about <strong>340,000 medical policies were surrendered</strong> between January 2024 and June 2025, according to BNM’s white paper on medical insurance.</p>
<p>MediAsas, first called the “Base MHIT plan”, is the response. It is one simple plan, the same at every provider, with cost-sharing and hospital payment rules meant to keep premiums affordable in the long run.</p>` },
      { id: 'teras-fleksi', h: 'Teras and Fleksi: the two plans', tocLabel: 'Teras vs Fleksi', html: `<p>MediAsas comes in two versions, each offered as conventional insurance or as takaful. The figures below come from BNM’s pilot programme, and BNM says the benefits may change in the final version launched in January 2027.</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>MediAsas Teras</th><th>MediAsas Fleksi</th></tr></thead>
<tbody>
<tr><td>Who it is for</td><td>People with no other medical cover</td><td>People with employer or other cover who want protection for large bills</td></tr>
<tr><td>Annual limit</td><td>RM100,000 (RM150,000 from age 60)</td><td>RM300,000</td></tr>
<tr><td>Lifetime limit</td><td>None</td><td>None</td></tr>
<tr><td>Deductible</td><td>RM500 per illness or injury (RM1,000 from age 60) at network hospitals</td><td>RM10,000 a year at network hospitals, RM15,000 elsewhere</td></tr>
<tr><td>Outside the hospital network</td><td>Deductible plus 20% co-payment, capped at RM3,000</td><td>Higher deductible</td></tr>
<tr><td>No deductible for</td><td>Government hospitals, emergencies and outpatient cancer treatment</td><td>No waivers</td></tr>
</tbody></table></div>
<p>A <strong>deductible</strong> is the amount you pay yourself before the plan pays, and a <strong>co-payment</strong> is a share of the bill you pay on top. Both keep premiums lower.</p>` },
      { id: 'covered', h: 'What MediAsas covers', tocLabel: 'What it covers', html: `<ul>
<li>Hospital stays in a shared room (two or four beds), intensive care, surgery and day surgery, and ambulance. You can upgrade to a single room if you pay the difference.</li>
<li>Tests and consultations up to 30 days before admission and 90 days after, including physiotherapy, home nursing and the GP visit that referred you.</li>
<li>Outpatient cancer treatment such as chemotherapy and radiotherapy.</li>
<li>Outpatient care at hospitals for dengue, influenza, bronchitis and pneumonia, up to RM3,000 a year.</li>
</ul>
<p>It doesn’t cover treatment overseas, and there is no no-claim bonus.</p>
${figure('gp-consultation', 'A doctor talking with a patient in a consultation room', 'MediAsas also pays for the GP visit that refers you to hospital, and for follow-up after discharge.')}` },
      { id: 'excluded', h: 'What it doesn’t cover', tocLabel: 'Exclusions', html: `<p>BNM lists 35 main exclusions. The most important are:</p>
<ul>
<li><strong>Pre-existing conditions</strong>, and congenital or hereditary conditions</li>
<li>Mental and nervous disorders</li>
<li>Pregnancy, childbirth and fertility treatment</li>
<li>Dental treatment, spectacles and eye surgery to correct vision</li>
<li>Cosmetic surgery and weight management</li>
<li>Implanted devices such as pacemakers and hearing aids</li>
<li>Sexually transmitted infections, including HIV</li>
<li>Self-harm, substance misuse and hazardous sports</li>
</ul>
<p>There is also a <strong>30-day waiting period</strong> for illness, though accidents are covered straight away, and a <strong>120-day waiting period</strong> for specified illnesses. Read the full list of exclusions in the policy before you buy.</p>` },
      { id: 'eligibility', h: 'Who can buy it', tocLabel: 'Who can buy it', html: `<ul>
<li>You can join from birth up to age 70, and renew each year up to age 85.</li>
<li>The pilot was limited to Malaysian citizens, but BNM says permanent residents and foreigners living in Malaysia will be able to join at the national launch.</li>
<li>MediAsas is fully underwritten. You must answer a health questionnaire honestly, and the insurer can turn you down, charge more or exclude a condition, although BNM has said some well-managed conditions may be accepted.</li>
<li>You can hold only one MediAsas policy at a time. If you cancel it, you must go through underwriting again to rejoin.</li>
</ul>
<p>If you left something out by mistake, the insurer can’t dispute a claim on that basis after seven years. The exceptions are fraud, deliberate non-disclosure, and major illnesses such as cancer, organ failure and serious heart disease that existed before cover started.</p>` },
      { id: 'cost', h: 'How much will it cost?', tocLabel: 'Cost', html: `<p><strong>Final premiums have not been published.</strong> The government has indicated a range of about <strong>RM60 to RM550 a month</strong>, depending on your age when you join, with the lowest premiums for younger people. Insurers will publish prices closer to the January 2027 launch.</p>
<p>Premiums aren’t guaranteed. They rise as you get older, and they can be reviewed for everyone in the plan based on how the whole MediAsas pool performs, with at least 30 days’ written notice. Making a claim doesn’t push up your own premium. BNM plans an independent governance board to review prices each year.</p>
<p>Budget 2027 adds two ways to help pay:</p>
<ul>
<li>EPF members <strong>under 55</strong> can pay premiums from <strong>Akaun Sejahtera</strong> (Account 2).</li>
<li>Companies with <strong>fewer than 75 staff</strong> get <strong>RM200 off each employee’s first-year premium</strong>, for up to 50 employees. How employers claim this hasn’t been announced yet.</li>
</ul>
<p>Premiums may also qualify for income tax relief on medical insurance, subject to LHDN’s rules.</p>` },
      { id: 'drg', h: 'How hospitals are paid, and why it matters', tocLabel: 'How hospitals are paid', html: `<p>MediAsas network hospitals are paid a set amount for each type of diagnosis and treatment, known as <strong>Diagnosis Related Groups (DRG)</strong>, instead of item by item. The aim is to stop costs rising unpredictably, which keeps premiums stable.</p>
<p>Your deductible and limits stay the same either way. In BNM’s example, a hospital stay for food poisoning billed at RM12,000 might be paid at RM10,000 under DRG. Separately, Budget 2027 requires all private hospitals to use standard, transparent charge categories on bills from 2027.</p>` },
      { id: 'should-you', h: 'Should you get MediAsas?', tocLabel: 'Is it right for you?', html: `<ul>
<li>If you have no medical cover, Teras is designed for you. Compare prices when they are published in early 2027.</li>
<li>If you only have employer cover, bear in mind that employer plans usually end when you leave the job and may have low limits. Fleksi is designed to sit on top of them for large bills.</li>
<li>If you already have a personal plan, BNM says MediAsas is meant to complement it, not replace it. Compare limits, room and board, exclusions and premiums carefully. Your current plan may cover conditions MediAsas excludes, especially one you have developed since you bought it.</li>
<li>If you are on a low income, PeKa B40 and MySalam already give eligible Malaysians free protection, and government hospitals are still heavily subsidised.</li>
</ul>
<div class="box box--pink" role="note"><span class="box__title">Don’t cancel your current plan first</span><p style="font-size:16px;line-height:1.6">If you cancel an existing policy, any condition you have developed since it started is likely to count as pre-existing under MediAsas and won’t be covered. Only change plans once new cover has been approved and you have compared what you would lose.</p></div>` },
    ],
    clinicsMode: 'directory',
    clinicsHeading: 'Find a GP before you need a hospital',
    clinicsTocLabel: 'Find a GP',
    clinicsIntro: 'A regular GP can manage most illnesses, refer you to a specialist when needed, and give you the referral letter many insurers ask for. Our directory lists GP clinics across Kuala Lumpur, Selangor and other states, with opening hours and directions.',
    clinicLinks: [['/clinics/gp-clinics/', 'GP clinics'], ['/clinics/open-late/', 'Clinics open late'], ['/clinics/open-24-hours/', '24-hour clinics']],
    faqs: [
      ['When does MediAsas start?', 'It launches nationwide in January 2027. A pilot with six insurers and takaful operators and 10 private hospitals ran in the Klang Valley from July 2026.'],
      ['How much is MediAsas a month?', 'Final premiums haven’t been published. The government has indicated about RM60 to RM550 a month, depending on your age when you join.'],
      ['What is the difference between MediAsas Teras and Fleksi?', 'Teras is a basic plan with an annual limit of RM100,000 (RM150,000 from age 60) and a deductible of RM500 per illness at network hospitals. Fleksi has a RM300,000 limit and a RM10,000 yearly deductible, and is meant to top up employer cover.'],
      ['Does MediAsas cover pre-existing conditions?', 'No. MediAsas is fully underwritten and excludes pre-existing conditions, although the insurer may accept some well-managed conditions.'],
      ['Can I use EPF to pay for MediAsas?', 'Yes, if you are under 55. Budget 2027 allows EPF members to pay MediAsas premiums from Akaun Sejahtera.'],
      ['Should I cancel my current medical insurance for MediAsas?', 'Not until you have compared carefully and your new cover is approved. Conditions you developed after buying your current plan would likely count as pre-existing under MediAsas and be excluded.'],
    ],
    sources: [
      ['Bank Negara Malaysia — MediAsas FAQs, pilot programme (29 Jul 2026)', 'https://www.bnm.gov.my/documents/20124/22555060/MediAsas_Pilot_FAQs_Customers.pdf'],
      ['Bank Negara Malaysia — Resetting medical insurance and takaful: white paper (22 Jan 2026)', 'https://www.bnm.gov.my/-/mhitreset'],
      ['The Star — Finance Ministry unveils MediAsas health insurance pilot (6 Jul 2026)', 'https://www.thestar.com.my/news/nation/2026/07/06/finance-ministry-unveils-039mediasas039-health-insurance-pilot-to-begin-end-of-july'],
      ['The Star — Bank Negara plans governance framework to keep MediAsas sustainable (29 Jul 2026)', 'https://www.thestar.com.my/business/business-news/2026/07/29/bank-negara-plans-to-set-up-governance-framework-to-keep-mediasas-sustainable-and-affordable'],
      ['RinggitPlus — MediAsas Teras and Fleksi set to launch with deductibles from RM500 (29 Sep 2026)', 'https://ringgitplus.com/en/blog/event/mediasas-teras-and-fleksi-set-to-launch-with-deductibles-from-rm500.html'],
      ['Lowyat.NET — Budget 2027: MediAsas to launch in January (9 Oct 2026)', 'https://www.lowyat.net/2026/406897/budget-2027-mediasas-to-launch-january/'],
      ['The Star — LIAM welcomes RM200 MediAsas subsidy for SME employees (9 Oct 2026)', 'https://www.thestar.com.my/business/business-news/2026/10/09/liam-welcomes-rm200-mediasas-subsidy-for-eligible-sme-employees'],
      ['CodeBlue — Budget 2027: RM200 MediAsas premium subsidies for 200,000 workers (Oct 2026)', 'https://codeblue.galencentre.org/2026/10/budget-2027-rm200-mediasas-premium-subsidies-for-200000-workers-in-first-year/'],
      ['Ministry of Finance — Budget 2027 speech (9 Oct 2026)', 'https://belanjawan.mof.gov.my/pdf/belanjawan2027/ucapan/ub27.pdf'],
      ['RinggitPlus — Premium hikes drive over 340,000 medical insurance cancellations (27 Jan 2026)', 'https://ringgitplus.com/en/blog/personal-finance-news/premium-hikes-drive-over-340000-medical-insurance-cancellations.html'],
      ['CodeBlue — Bank Negara caps medical insurance premium hikes at 10% for most policyholders (Dec 2024)', 'https://codeblue.galencentre.org/2024/12/bank-negara-caps-medical-insurance-premium-hikes-at-10-for-most-policyholders/'],
    ],
    related: ['mysalam-malaysia', 'budget-2027-health-malaysia', 'free-health-screening-malaysia'],
  },
];
