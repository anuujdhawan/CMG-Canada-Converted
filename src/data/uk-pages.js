import { site } from "@/config/site";

/*
 * United Kingdom landing page.
 *
 * Keep this page authored and UK-focused. The shared service template must
 * not append generic local or keyword copy to this route.
 */

const ukPath = "/canada-immigration-from-uk";
const ukUrl = `${site.url.replace(/\/$/, "")}${ukPath}`;

const OFFICIAL = {
  immigration: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada.html",
  expressEntry: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html",
  pnp: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html",
  expressEntryRounds: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/rounds-invitations.html",
  languageTests: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html",
  educationAssessment: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/education-assessment.html",
  proofFunds: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html",
  processingTimes: "https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html",
  expressEntryStatus: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/apply-permanent-residence/check-your-status.html",
  fees: "https://ircc.canada.ca/English/information/fees/fees.asp",
  exchangeRate: "https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/",
  crs: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html",
  iec: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec.html",
  iecEligibility: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec/eligibility.html?selection=gb-wh",
  iecRounds: "https://ircc.canada.ca/english/work/iec/selections.asp",
  workPermit: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html",
  studyPermit: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html",
  eta: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html",
  visaEtaCheck: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/check-visa-eta.html",
  policeUk: "https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how/united-kingdom.html",
  acro: "https://acro.police.uk/s/acro-services/police-certificates",
  panelPhysicians: "https://secure.cic.gc.ca/pp-md/pp-list.aspx",
  ciccRegister: site.rcic.registerUrl,
  ciccProfile: site.rcic.profileUrl,
  representative: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative/choose.html",
};

/** Q/A paragraph pairs are normalized into the shared visible FAQ section. */
const faq = (question, answer) => [
  { type: "paragraph", text: `Q: ${question}` },
  { type: "paragraph", text: `A: ${answer}` },
];

const ukFaqs = [
  faq(
    "Do UK citizens need an eTA or a visa to visit Canada?",
    `For most short air visits, a traveller using a valid British citizen passport needs an approved electronic travel authorization (eTA), not a visitor visa. The eTA lets you board a flight; a border officer decides whether to admit you. It does not permit work or study. Check [IRCC’s travel-document checker](${OFFICIAL.visaEtaCheck}) for your passport and trip.`,
  ),
  faq(
    "Can I move to Canada from the UK without a job offer?",
    `Possibly. Some permanent-residence routes, including the Federal Skilled Worker Program, can be available without a job offer, while other programs or provincial streams may require one or different evidence. Meeting minimum eligibility does not guarantee an Express Entry invitation. Compare the current [IRCC program rules](${OFFICIAL.immigration}) before choosing a route.`,
  ),
  faq(
    "Is there an age limit for moving to Canada from the UK?",
    `There is no single age limit for every Canadian permanent-residence route, although age can affect Express Entry ranking. International Experience Canada has its own citizenship and category rules; the current UK eligibility page lists an age range of 18 to 35 for British citizens. Check [the live UK IEC rules](${OFFICIAL.iecEligibility}) before planning around age or participation limits.`,
  ),
  faq(
    "Do UK qualifications count for Canadian immigration, or do I need an ECA?",
    `A UK qualification may support an application, but an Educational Credential Assessment (ECA) is needed in some situations, such as claiming foreign-education points or meeting a program requirement. An ECA is not a professional licence. Check [IRCC’s ECA rules](${OFFICIAL.educationAssessment}) and the regulator for your occupation.`,
  ),
  faq(
    "Which English test do UK applicants need for Express Entry?",
    `A UK passport or first language does not replace a designated language test when the program requires one. IRCC accepts CELPIP-General, IELTS General Training and PTE Core for English, plus TEF Canada and TCF Canada for French. Results must meet the program rules and validity period. See [IRCC’s approved tests](${OFFICIAL.languageTests}).`,
  ),
  faq(
    "Which UK police certificate does IRCC require?",
    `The exact police-certificate instructions depend on the application and residence history. Follow IRCC’s current [United Kingdom police-certificate instructions](${OFFICIAL.policeUk}) for the correct certificate and issuing service; do not rely on an old checklist or assume one process applies to every part of the UK.`,
  ),
  faq(
    "Can my partner and children be included in a Canada immigration application?",
    `Some permanent-residence applications allow an applicant to declare and include an eligible spouse or partner and dependent children, subject to the route’s rules. Family composition must be reported accurately even if a family member is not accompanying the applicant. A spouse’s language or education may affect Express Entry factors where applicable; it does not guarantee an invitation.`,
  ),
  faq(
    "How much money do UK applicants need to show for Canada?",
    `There is no one amount for every applicant. Settlement-fund requirements depend on the program and family size, and some applicants are exempt. IRCC’s exception for certain job-offer cases requires both a valid job offer and authorization to work in Canada; a job offer alone is not enough. Check [the current proof-of-funds table and exceptions](${OFFICIAL.proofFunds}).`,
  ),
  faq(
    "How long does it take to move to Canada from the UK?",
    `The total depends on document preparation, route eligibility, any invitation wait and the complete application review. IRCC’s Express Entry processing standard applies after it receives a complete permanent-residence application; it does not measure the time from a first language test to landing. Check [current processing estimates](${OFFICIAL.processingTimes}) and treat them as estimates, not promised dates.`,
  ),
  faq(
    "Can a UK-based applicant work with a Canadian immigration consultant remotely?",
    `Yes. Commonwealth Migration Group can arrange online consultations for clients outside Canada. Before retaining any paid representative, confirm the person’s current status in the [CICC Public Register](${OFFICIAL.ciccRegister}), read the written service agreement and understand the fees. No representative can guarantee an immigration decision.`,
  ),
];

const relatedPages = [
  "Express Entry Canada: compare the federal programs and application steps → /immigrate/express-entry",
  "Federal Skilled Worker Program: check the selection factors for foreign work experience → /immigrate/federal-skilled-worker",
  "Provincial Nominee Programs: compare provincial and territorial streams → /immigrate/provincial-nominee-program-all-provinces-consolidated",
  "International Experience Canada: review working-holiday and youth-mobility options → /work-and-study/international-experience-canada-iec",
  "Canada work permit overview: compare employer-specific and open permits → /work-and-study/canada-work-permit-overview",
  "Canada study permit: check the current application requirements → /work-and-study/canada-study-permit",
  "Express Entry CRS calculator: estimate a score from your current profile → /tools/express-entry-crs-calculator",
  "Express Entry rounds: review historical invitation results → /immigration-draws",
  "Free Canada immigration assessment: organize your UK-to-Canada questions → /assessment/free-canada-immigration-assessment",
  "Book a consultation with a Canadian immigration consultant → /contact/book-immigration-consultation-canada",
];

const consultant = site.rcic.consultant;

export const ukPages = [
  {
    url: ukUrl,
    path: ukPath,
    seoTitle: "Move to Canada from the UK: Canadian Immigration Routes",
    metaDescription:
      "Moving to Canada from the UK? Compare PR routes, Express Entry, IEC, work and study permits, UK documents, costs and timelines. Get a free RCIC assessment.",
    openGraphTitle: "Move to Canada from the UK: Canadian Immigration Routes",
    openGraphDescription:
      "Moving to Canada from the UK? Compare PR routes, Express Entry, IEC, work and study permits, UK documents, costs and timelines. Get a free RCIC assessment.",
    h1: "Move to Canada from the UK: Visas, PR Routes and Requirements",
    title: "Move to Canada from the UK: Visas, PR Routes and Requirements",
    description:
      "Moving to Canada from the UK? Compare PR routes, Express Entry, IEC, work and study permits, UK documents, costs and timelines. Get a free RCIC assessment.",
    hero: {
      lead: "Compare permanent-residence and temporary routes, then check the UK evidence and deadlines relevant to your plan.",
    },
    heroImageAlt: "Move to Canada from the UK with Commonwealth Migration Group",
    heroPrimaryCta: {
      label: "Get a free UK assessment",
      href: "/assessment/free-canada-immigration-assessment",
    },
    heroSecondaryCta: { label: "Compare routes", href: "#routes" },
    quickAnswer:
      "British citizens can move to Canada if they qualify for a route such as Express Entry, provincial nomination, family sponsorship, work, study or International Experience Canada. Eligibility depends on the program. IRCC aims to process many complete Express Entry applications within six months, after invitation and submission.",
    author: {
      name: consultant.name,
      credential: `RCIC ${site.rcic.number}`,
      role: consultant.role,
      url: OFFICIAL.ciccProfile,
    },
    lastUpdatedLabel: "Updated 15 December 2026",
    lastModified: "2026-12-15",
    priority: 0.9,
    status: "Content Ready",
    contentMode: "authored",
    suppressTableSeoIntro: true,
    hideServicePlanSection: true,
    hideServiceImageGallery: true,
    hideServiceRouteGuide: true,
    hideTransitionSection: true,
    faqSectionId: "faqs",
    contentEyebrow: "UK applicant guide",
    contentTitle: "Compare the route, evidence and timing",
    contentLead: "Use the official links beside each topic to confirm the rules that apply to your application.",
    guideSupport: {
      eyebrow: "UK-to-Canada preparation",
      title: "Start with the evidence that shapes your route",
      paragraphs: [],
      checks: [
        "Write down whether your goal is permanent residence, work, study, family reunification or a visit.",
        "Separate UK citizenship/passport details from your current country of residence.",
        "Check which language result, ECA, police certificate and funds evidence your route asks for.",
        "Use current IRCC and provincial instructions before paying a fee or relying on a timeline.",
      ],
    },
    onThisPage: [
      { id: "routes", label: "Visa routes" },
      { id: "express-entry", label: "Express Entry" },
      { id: "pnp", label: "PNP" },
      { id: "iec", label: "Working holiday" },
      { id: "work", label: "Work permits" },
      { id: "study", label: "Study" },
      { id: "documents", label: "UK documents" },
      { id: "costs", label: "Costs" },
      { id: "timeline", label: "Timeline" },
      { id: "faqs", label: "FAQs" },
      { id: "assessment", label: "Assessment" },
    ],
    keywords: [
      "move to Canada from the UK",
      "Canada immigration from the UK",
      "moving to Canada from the UK",
      "Canada PR from the UK",
      "Express Entry from the UK",
      "Canada working holiday visa for UK citizens",
      "Canada work permit from the UK",
      "Canada study permit for UK citizens",
      "Canada immigration consultant UK",
      "Canada visa for British citizens",
      "UK police certificate for Canada immigration",
    ],
    contentBlocks: [
      {
        type: "heading",
        level: 2,
        id: "routes",
        text: "Which Canadian immigration route may fit your situation?",
      },
      {
        type: "paragraph",
        text: "The right Canadian route depends on whether you want permanent residence, temporary work or study permission, family reunification, or a visit. A UK address or British passport does not qualify someone by itself; each program has its own eligibility and evidence rules.",
      },
      {
        type: "paragraph",
        text: `Use this comparison to choose which rules to check first. For detailed requirements, start with the [IRCC immigration program directory](${OFFICIAL.immigration}) and the relevant [Express Entry guide](/immigrate/express-entry), [PNP overview](/immigrate/provincial-nominee-program-all-provinces-consolidated) or [IEC guide](/work-and-study/international-experience-canada-iec).`,
      },
      {
        type: "table",
        rows: [
          ["Route", "May fit when", "Check first"],
          ["Express Entry", "You may qualify for a federal skilled-worker program and want to pursue permanent residence.", "Program eligibility, approved language results, education evidence and current CRS/draw rules."],
          ["Provincial Nominee Program", "Your occupation, job offer, work history or destination may fit a province or territory’s stream.", "The exact stream, intake status, provincial criteria and genuine plan to settle there."],
          ["International Experience Canada", "You are a British citizen considering temporary work and travel under a current UK IEC category.", "Citizenship, age, participation history, category, pool status, insurance and funds."],
          ["Work permit", "A Canadian employer or a specific open-work-permit category may support temporary work authorization.", "Whether an LMIA or exemption applies and the conditions on the permit you need."],
          ["Study permit", "You have a study plan at an eligible Canadian school and can support the application requirements.", "School/program eligibility, study purpose, funds and any current attestation requirement."],
          ["Family sponsorship", "An eligible Canadian citizen or permanent resident may sponsor a qualifying family member.", "The relationship category, sponsor eligibility, undertaking and current application rules."],
          ["Visitor eTA or visa", "You want to visit Canada temporarily rather than work or study.", "Passport nationality, travel method, trip purpose and the document IRCC requires."],
        ],
      },
      {
        type: "paragraph",
        text: `British citizenship can affect travel and IEC eligibility, but it is not the same as living in the UK. If you hold another passport or dual nationality, check the rules for the passport and program you will actually use. A temporary permit does not automatically become permanent residence.`,
      },
      { type: "heading", level: 3, text: "Route outcomes, timing and government fees" },
      {
        type: "paragraph",
        text: `These are approximate GBP conversions using the Bank of Canada rate for 15 December 2026, GBP 1 = CAD 1.8508. IRCC collects fees in CAD. Processing times vary and exclude preparation and invitation waits. Biometrics and other charges may be extra. Check the [IRCC fee list](${OFFICIAL.fees}) and [processing times](${OFFICIAL.processingTimes}) before applying.`,
      },
      {
        type: "table",
        rows: [
          ["Route", "PR and timing", "Approximate government fees in GBP"],
          ["Express Entry", "A route to PR after invitation and approval. IRCC aims to process many complete applications within 6 months.", "About £859 per principal applicant, including the right of PR fee. Biometrics may be extra."],
          ["Provincial Nominee Program", "A nomination can lead to PR. Provincial and federal stages vary.", "About £859 federal economic PR fee, plus any provincial fee."],
          ["International Experience Canada", "Temporary work. A later PR application requires separate eligibility. Pool and permit timing vary.", "About £101.44 IEC fee, plus £54.03 for the Working Holiday open work permit holder fee."],
          ["Work permit", "Temporary permission. Canadian work experience may support a separate PR route. Timing varies.", "Usually about £83.75. Other fees may apply."],
          ["Study permit", "Temporary permission. A PGWP and later PR each have separate requirements. Timing varies.", "About £81.05 per study permit."],
          ["Family sponsorship", "Can lead to PR if approved. Timing depends on the sponsorship category and processing location.", "See the IRCC fee list for the family category."],
          ["Visitor eTA or visa", "A visit does not itself lead to PR. Some eTAs are approved quickly, while others take longer.", "About £3.78 for an eTA or £54.03 for a visitor visa per person."],
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "express-entry",
        text: "Can UK citizens apply for Canada PR through Express Entry?",
      },
      {
        type: "paragraph",
        text: "Yes. Eligible UK citizens and UK residents can use the same federal Express Entry programs as other applicants; there is no separate UK permanent-residence stream. First qualify for a participating program, then your CRS profile may be considered in an invitation round that fits its rules.",
      },
      { type: "heading", level: 3, text: "Worked example of a CRS score" },
      {
        type: "paragraph",
        text: "Consider a single applicant aged 32 with a bachelor’s degree assessed as equivalent to a Canadian bachelor’s, four years of qualifying foreign skilled work and IELTS General Training scores of 8 in listening and 7 in reading, writing and speaking. Assume no Canadian work experience, French results or additional points.",
      },
      {
        type: "table",
        rows: [
          ["Factor", "Points"],
          ["Age", "94"],
          ["Education", "120"],
          ["First official language, CLB 9 in all abilities", "124"],
          ["Education and language transferability", "25"],
          ["Foreign work and language transferability", "50"],
          ["Estimated CRS", "413"],
        ],
      },
      {
        type: "paragraph",
        text: `This example does not establish program eligibility or guarantee an invitation. An eligible Express Entry aligned provincial nomination can add 600 points. French proficiency and category eligibility have separate requirements. Try the [CRS calculator](/tools/express-entry-crs-calculator) and check [IRCC’s scoring criteria](${OFFICIAL.crs}).`,
      },
      { type: "heading", level: 3, text: "Recent Express Entry invitation rounds" },
      {
        type: "paragraph",
        text: `The four most recent rounds in the [official IRCC feed](https://www.canada.ca/content/dam/ircc/documents/json/ee_rounds_123_en.json) checked on 15 December 2026 are shown below. Each round has its own eligibility criteria.`,
      },
      {
        type: "table",
        rows: [
          ["Round type", "Date", "Invitations", "Lowest CRS"],
          ["Skilled Military Recruits", "14 December 2026", "2", "367"],
          ["Canadian Experience Class", "9 December 2026", "6,000", "550"],
          ["Provincial Nominee Program", "7 December 2026", "717", "688"],
          ["STEM occupations", "26 November 2026", "600", "547"],
        ],
      },
      {
        type: "paragraph",
        text: `A lower cutoff in a targeted round only applies to eligible candidates. See the [live draw tracker](/immigration-draws) for newer rounds and [IRCC’s invitation instructions](${OFFICIAL.expressEntryRounds}) for the full criteria.`,
      },
      {
        type: "paragraph",
        text: `Express Entry manages applications for the Federal Skilled Worker Program, Canadian Experience Class and Federal Skilled Trades Program. A CRS estimate is a ranking aid, not program eligibility or a promise of an invitation. Draw types, categories, score rules and invitation cutoffs can change, so compare your profile with the current [IRCC Express Entry instructions](${OFFICIAL.expressEntry}) and [official invitation rounds](${OFFICIAL.expressEntryRounds}).`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Confirm that your work history and other facts meet at least one participating program before focusing on a CRS score.",
          `Book an approved English or French test. IRCC accepts IELTS General Training, CELPIP-General and PTE Core for English; UK citizenship does not waive the test. See [current test rules](${OFFICIAL.languageTests}).`,
          `Check whether you need an Educational Credential Assessment for the education you plan to claim. An ECA compares education; it does not grant a professional licence. See [IRCC’s ECA rules](${OFFICIAL.educationAssessment}).`,
          "Ask employers for accurate letters that show duties, dates, hours and compensation; match the actual work to the relevant Canadian occupation description rather than relying on a job title.",
          `Estimate the score with the [Express Entry CRS calculator](/tools/express-entry-crs-calculator), then compare your options with the [Express Entry guide](/immigrate/express-entry) and [draw tracker](/immigration-draws).`,
        ],
      },
      {
        type: "paragraph",
        text: `Past invitation rounds can show what happened on a particular date, but they do not predict the next round. Check the live [CRS criteria](${OFFICIAL.crs}) before relying on score details, and keep a second route under review if your profile or the draw rules change.`,
      },
      {
        type: "heading",
        level: 2,
        id: "pnp",
        text: "Which provinces nominate UK applicants?",
      },
      {
        type: "paragraph",
        text: "A province or territory may nominate an applicant who meets the rules of a particular stream and intends to settle there. These streams are not UK-specific: selection can depend on occupation, job offer, work history, education, language, local connections and intake priorities. Quebec has a separate selection system.",
      },
      {
        type: "paragraph",
        text: `Compare the actual stream rather than choosing a province from a past draw headline. Check its open/closed status, employer conditions, evidence, fees and whether it is linked to Express Entry. A nomination is a step in a permanent-residence process, not a final federal approval. Start with [IRCC’s PNP overview](${OFFICIAL.pnp}) and our [provincial nominee program guide](/immigrate/provincial-nominee-program-all-provinces-consolidated).`,
      },
      {
        type: "heading",
        level: 2,
        id: "iec",
        text: "Can UK citizens get a working holiday visa for Canada?",
      },
      {
        type: "paragraph",
        text: "British citizens aged 18 to 35 may be eligible for an International Experience Canada category, including Working Holiday, if they meet the current citizenship, category, participation and application rules. IEC eligibility is based on citizenship and the youth-mobility agreement, not UK residence alone.",
      },
      {
        type: "paragraph",
        text: `Working Holiday may allow an open work permit, while Young Professionals and International Co-op have different requirements. Age range, participation limits, pool status, invitations, fees, funds and insurance must be checked for the current season. An invitation is not guaranteed, and Canadian work experience leads to another immigration option only if that separate program’s rules are met. See [the UK IEC eligibility rules](${OFFICIAL.iecEligibility}), [current invitation rounds](${OFFICIAL.iecRounds}) and our [IEC guide](/work-and-study/international-experience-canada-iec).`,
      },
      {
        type: "heading",
        level: 2,
        id: "work",
        text: "How do I get a work permit for Canada from the UK?",
      },
      {
        type: "paragraph",
        text: "A UK applicant needs a Canadian work-permit route that fits the job and personal circumstances; a job offer by itself does not authorize work. Depending on the category, an employer may need a Labour Market Impact Assessment (LMIA) or may qualify for an exemption, and the worker still needs the required permit or authorization.",
      },
      {
        type: "paragraph",
        text: `Check whether the permit is employer-specific or open, what conditions it carries, and whether the employer’s role and offer meet the current rules. Do not assume that a UK passport creates a work-permit exemption. Review [IRCC’s work permit instructions](${OFFICIAL.workPermit}) and our [Canada work permit overview](/work-and-study/canada-work-permit-overview) before accepting a start date or changing jobs.`,
      },
      {
        type: "heading",
        level: 2,
        id: "study",
        text: "Can I study in Canada as a UK citizen?",
      },
      {
        type: "paragraph",
        text: "Yes, if you meet the study-permit requirements for your course and situation. A UK passport may affect travel-document requirements, but it does not replace a study permit when one is required for the intended studies.",
      },
      {
        type: "paragraph",
        text: `Check the designated learning institution and program, acceptance documents, funds, study purpose and any provincial or territorial attestation letter requirement or exemption in force when you apply. A Post-Graduation Work Permit (PGWP) or later permanent residence is not automatic; each has separate eligibility rules. See [IRCC’s study permit instructions](${OFFICIAL.studyPermit}), our [study permit guide](/work-and-study/canada-study-permit) and [PGWP guide](/work-and-study/post-graduation-work-permit-pgwp).`,
      },
      {
        type: "heading",
        level: 2,
        id: "documents",
        text: "What documents do UK applicants need?",
      },
      {
        type: "paragraph",
        text: "There is no single document list for every UK applicant. Start with the checklist for your chosen program, then add the identity, family, employment, education, police, medical and financial records that IRCC or the province asks for in your circumstances.",
      },
      {
        type: "table",
        rows: [
          ["Evidence area", "What to check", "Official starting point"],
          ["Language test", "Use a test accepted for the program. Express Entry accepts IELTS General Training, CELPIP-General or PTE Core for English, and TEF Canada or TCF Canada for French. Check the result’s validity date.", `[IRCC accepted tests](${OFFICIAL.languageTests})`],
          ["Education", "Obtain an ECA from a designated organization when required for program eligibility or points. An ECA is not professional licensing.", `[IRCC ECA instructions](${OFFICIAL.educationAssessment})`],
          ["Police certificate", "Follow the country-specific instruction for the country and period IRCC asks you to document. Use the live UK page for the correct issuing service; it may direct applicants to ACRO.", `[IRCC UK certificate rules](${OFFICIAL.policeUk}) · [ACRO](${OFFICIAL.acro})`],
          ["Medical exam", "If required, book with an IRCC-designated panel physician; a UK GP examination is not a substitute.", `[IRCC panel physician list](${OFFICIAL.panelPhysicians})`],
          ["Employment", "Keep employer letters, duties, dates, hours and pay consistent with forms and the occupation being claimed.", `[Express Entry guide](${OFFICIAL.expressEntry})`],
          ["Funds", "Check whether proof is required for your route, how family size is counted and how the amount must be documented.", `[IRCC proof-of-funds rules](${OFFICIAL.proofFunds})`],
          ["Identity and history", "Prepare passports, civil-status records, travel/residence history and prior application details that apply to your route.", `[IRCC immigration program directory](${OFFICIAL.immigration})`],
        ],
      },
      {
        type: "paragraph",
        text: "Order longer-lead items early, but time police certificates and medical exams according to the relevant instructions. Keep translations, original records and supporting explanations together, and do not submit documents that the program has not asked for without checking why they are needed.",
      },
      {
        type: "heading",
        level: 2,
        id: "costs",
        text: "How much does it cost to move to Canada from the UK?",
      },
      {
        type: "paragraph",
        text: `For a single economic immigration applicant, federal PR processing and right of PR fees total about £859.09 at the [Bank of Canada rate](${OFFICIAL.exchangeRate}) for 15 December 2026 of GBP 1 = CAD 1.8508. IRCC collects these fees in CAD. Biometrics and other costs may be extra. Settlement funds are a separate requirement for applicable programs.`,
      },
      {
        type: "table",
        rows: [
          ["Item", "Approximate GBP"],
          ["PR processing fee, per principal applicant", "£534.90"],
          ["Right of permanent residence fee, per adult", "£324.18"],
          ["Biometrics, per person if required", "£45.93"],
          ["Settlement funds, family of 1", "£8,246.70"],
          ["Settlement funds, family of 4", "£15,324.18"],
        ],
      },
      {
        type: "paragraph",
        text: `Settlement funds are not a fee. Canadian Experience Class applicants and applicants who are authorized to work in Canada and have a valid job offer do not need to show settlement funds under these IRCC rules. Check [current proof-of-funds requirements](${OFFICIAL.proofFunds}) for family size and exemptions. Exchange rates and fees can change. Allow for language tests, education assessments, police certificates, medicals and travel where applicable.`,
      },
      {
        type: "paragraph",
        text: "There is no reliable single total: costs depend on the route, family size, document needs, travel plan and whether professional representation is used. Budget government charges separately from the settlement funds you may need to show; settlement funds are not an application fee.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "IRCC application, biometrics and permit or permanent-residence fees that apply to the selected route.",
          "Language testing, an Educational Credential Assessment, police certificates, medical exams, translations or document certification where required.",
          "Settlement funds where the route requires them; check the current IRCC amount for your family size and any exemption.",
          "Travel, insurance, housing, shipping and other relocation expenses, which are separate from IRCC fees and proof of funds.",
          "Professional fees, if you retain a representative; compare the written service scope and fee agreement before paying.",
        ],
      },
      {
        type: "paragraph",
        text: `IRCC updates fees and program instructions. Check the [current IRCC fee list](${OFFICIAL.fees}) and [proof-of-funds rules](${OFFICIAL.proofFunds}) when planning payment. Do not rely on an old GBP conversion or treat a fee estimate as the total cost of moving.`,
      },
      {
        type: "heading",
        level: 2,
        id: "timeline",
        text: "How long does it take to move to Canada from the UK?",
      },
      {
        type: "paragraph",
        text: "The total time varies by route. Preparing evidence, waiting for an invitation or provincial selection, submitting a complete application and receiving a decision are separate stages; the invitation wait can be uncertain.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Choose a route and confirm you meet its minimum eligibility rules.",
          "Prepare evidence such as language results, an ECA, police certificates and employer records where required; processing times vary by issuer.",
          "If the route uses a pool or invitation, wait for a selection that fits your profile. Past draws cannot predict the next one.",
          "After an invitation, submit the complete application and requested fees by the applicable deadline.",
          `Check the [current IRCC processing-time tool](${OFFICIAL.processingTimes}). IRCC says many complete Express Entry applications are processed within about six months after receipt, but an individual case can take longer.`,
        ],
      },
      {
        type: "paragraph",
        text: `The six-month Express Entry processing measure starts after IRCC receives a complete permanent-residence application, not when you book an English test or enter the pool. Review [IRCC’s processing explanation](${OFFICIAL.expressEntryStatus}) and avoid treating any end-to-end estimate as a promised landing date.`,
      },
      {
        type: "heading",
        level: 2,
        id: "common-mistakes",
        text: "Common mistakes UK applicants make",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Assuming a British passport or native English removes a required language-test or program step.",
          "Treating UK residence as proof of British citizenship or IEC eligibility.",
          "Confusing Express Entry program eligibility with CRS rank or an invitation.",
          "Using a job title instead of documented duties, dates, hours and pay to support work claims.",
          "Relying on old fee tables, draw cutoffs, fund amounts or police-certificate checklists.",
          "Showing money without checking the route’s funds rules and documenting where it came from.",
          "Ordering a medical exam or certificate too early without checking how long it will remain valid.",
          "Assuming a study permit, work permit, PNP nomination or IEC participation guarantees permanent residence.",
          "Paying an unverified representative or relying on a promised approval, invitation or processing date.",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "licensed-rcic",
        text: "Why work with a licensed RCIC from the UK?",
      },
      {
        type: "paragraph",
        text: `Commonwealth Migration Group is a Canadian immigration consultancy based in Brampton, Ontario, and offers online consultations for clients outside Canada. Pankaj Khanna is a Regulated Canadian Immigration Consultant (RCIC ${site.rcic.number}). Read [about Commonwealth Migration Group](/about/about-commonwealth-migration), verify his current record in the [CICC Public Register](${OFFICIAL.ciccProfile}) and review [Government of Canada guidance on choosing a representative](${OFFICIAL.representative}).`,
      },
      {
        type: "paragraph",
        text: "Before retaining a consultant, confirm who will provide the service, what the written agreement includes, which fees are separate and how updates will be handled. A representative can explain options and help organize an application, but IRCC, a province or another decision-maker controls the result.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Write down your goal, current status, citizenship/passport and any deadline.",
          "Prepare a short timeline of education, employment, travel and previous applications.",
          "Gather existing language, ECA, police-certificate and family records before the review.",
          "Use a [free Canada immigration assessment](/assessment/free-canada-immigration-assessment) or [book a consultation](/contact/book-immigration-consultation-canada) when route selection or evidence needs a file-specific review.",
        ],
      },
      { type: "heading", level: 2, id: "faqs", text: "Frequently asked questions" },
      // The shared FAQ normalizer uses these Q/A pairs for the visible section
      // and managed FAQPage schema so both versions come from the same copy.
      ...ukFaqs.flat(),
      { type: "heading", level: 2, text: "Related pages" },
      { type: "list", ordered: false, items: relatedPages },
    ],
    faqSectionId: "faqs",
    closingCta: {
      id: "assessment",
      title: "Plan your next step from the UK",
      description: "Start with your goal, current status and key dates. A focused review can help you identify which route and evidence questions to verify next.",
      label: "Start a free assessment",
      href: "/assessment/free-canada-immigration-assessment",
    },
    // Page-level JSON-LD is intentionally empty. ContentPage owns WebPage,
    // BreadcrumbList, Service and FAQPage schema for this route.
    jsonLd: [],
  },
];

/** Canonical path for the United Kingdom landing page. */
export const UK_LANDING_PATH = ukPath;

export default ukPages;
