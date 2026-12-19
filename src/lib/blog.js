import { getAllPages } from "./sitePages";
import { getDynamicShareImageUrl } from "./seo";
import { RESEARCH_BLOG_POSTS } from "@/data/blog-research";
import { sortBlogPostsByDate } from "./blogDates";

/**
 * The blog source predates publication-date fields. These dates are backfilled
 * from each article's first addition to the content registry; use an
 * authoritative publishedAt value on the post itself when one is available.
 */
const BLOG_PUBLISHED_AT_BY_SLUG = {
  "how-to-choose-immigration-consultant-brampton": "2026-12-09",
  "canada-immigration-levels-plan-2027-2029": "2026-12-08",
  "express-entry-high-wage-crs-points-november-2026": "2026-11-17",
  "canada-asylum-process-changes-november-2026": "2026-11-17",
  "canada-pr-transition-measures-2027-in-canada-workers": "2026-11-17",
  "new-pr-pathways-canada-2026": "2026-11-24",
  "northwest-territories-pnp-350-nominations-november-2026": "2026-11-18",
  "canada-temporary-foreign-worker-reforms-november-2026": "2026-11-18",
  "ircc-september-2026-application-inventory-guide": "2026-11-18",
  "oecd-canada-permanent-migration-2025-what-it-means": "2026-11-18",
  "canada-immigration-levels-plan-2026": "2026-09-22",
  "express-entry-canada-2026-categories": "2026-09-22",
  "crs-score-canada-how-to-improve": "2026-09-22",
  "canada-immigration-news-monthly-ircc-update": "2026-09-22",
  "canada-pr-pathways-2026": "2026-09-22",
  "provincial-nominee-program-canada-2026": "2026-09-22",
  "rural-community-immigration-pilot-canada": "2026-09-22",
  "atlantic-immigration-program-guide": "2026-09-22",
  "canada-work-permit-types-2026": "2026-09-22",
  "work-permit-job-loss-canada": "2026-11-05",
  "lmia-canada-explained": "2026-09-22",
  "pgwp-canada-2026": "2026-09-22",
  "canada-study-permit-2026": "2026-09-22",
  "canada-visitor-visa-documents-refusal": "2026-09-22",
  "canada-super-visa-2026": "2026-09-22",
  "spousal-sponsorship-canada-2026": "2026-09-22",
  "parents-grandparents-program-canada": "2026-09-22",
  "canada-immigration-processing-times": "2026-09-22",
  "canada-citizenship-requirements": "2026-09-22",
  "pr-card-renewal-canada": "2026-09-22",
  "what-delays-canada-immigration-application": "2026-09-22",
  "express-entry-french-language-category-2026": "2026-10-07",
  "canadian-experience-class-2026-requirements": "2026-10-07",
  "express-entry-proof-of-funds-2026": "2026-10-07",
  "express-entry-profile-expiry-what-to-do": "2026-10-07",
  "express-entry-oinp-changes-2026": "2026-10-28",
  "ontario-pnp-2026-oinp-updates": "2026-10-07",
  "alberta-advantage-immigration-program-2026": "2026-10-07",
  "bc-pnp-2026-streams-priorities": "2026-10-07",
  "manitoba-pnp-2026-skilled-worker-guide": "2026-10-07",
  "atlantic-immigration-program-employer-checklist": "2026-10-07",
  "francophone-community-immigration-pilot-canada": "2026-10-07",
  "lmia-wage-thresholds-2026": "2026-10-07",
  "rural-lmia-temporary-measures-2026": "2026-10-07",
  "spouse-open-work-permit-2026": "2026-10-07",
  "maintained-status-work-permit-extension-canada": "2026-10-07",
  "restore-status-canada-worker-student": "2026-10-07",
  "study-permit-pal-tal-exemption-2026": "2026-10-07",
  "pgwp-field-of-study-2026": "2026-10-07",
  "change-dli-study-permit-canada": "2026-10-07",
  "visitor-record-vs-trv-canada": "2026-10-07",
  "temporary-resident-permit-canada": "2026-11-13",
  "canada-immigration-scams-authorized-representative": "2026-10-07",
  "top-immigration-consultants-canada": "2026-11-05",
  "procedural-fairness-letter-how-to-respond": "2026-11-05",
  "choosing-right-immigration-consultant-mississauga": "2026-11-05",
  "express-entry-crs-changes-brampton-november-2026": "2026-10-27",
  "express-entry-2026-categories-brampton-workers": "2026-10-27",
  "low-crs-score-brampton-express-entry-options": "2026-10-27",
  "oinp-workforce-priority-stream-brampton-2026": "2026-10-27",
  "oinp-employer-portal-brampton-checklist-2026": "2026-10-27",
  "cec-work-experience-proof-brampton": "2026-10-27",
  "study-permit-pal-tal-brampton-ontario-2026": "2026-10-27",
  "change-dli-brampton-students-2026": "2026-10-27",
  "pgwp-eligibility-brampton-2026": "2026-10-27",
  "international-student-work-rules-brampton-2026": "2026-10-27",
  "spouse-open-work-permit-brampton-2026": "2026-10-27",
  "can-i-apply-for-pr-after-pgwp-brampton": "2026-10-27",
  "spousal-sponsorship-inland-outland-brampton": "2026-10-27",
  "common-law-sponsorship-evidence-ontario": "2026-10-27",
  "invitation-letter-canada-brampton-host-checklist": "2026-10-27",
  "super-visa-vs-visitor-visa-brampton-parents": "2026-10-27",
  "visitor-visa-refusal-officer-notes-2026-brampton": "2026-10-27",
  "work-permit-expiry-maintained-status-restoration-brampton": "2026-10-27",
  "lmia-for-employers-brampton-checklist-2026": "2026-10-27",
  "immigration-consultant-cost-ontario-brampton": "2026-10-27",
  "rcic-vs-immigration-lawyer-ontario": "2026-10-27",
  "pr-card-renewal-brampton-residency-obligation": "2026-10-27",
  "citizenship-application-brampton-physical-presence": "2026-10-27",
  "procedural-fairness-letter-response-brampton": "2026-10-27",
  "brampton-international-student-housing-status-checklist": "2026-10-27",
  "canada-immigration-consulting-firms": "2026-10-29",
};

export const BLOG_CATEGORIES = [
  {
    slug: "express-entry",
    label: "Express Entry",
    title: "Points, programs and permanent residence",
    description: "Understand the federal programs, CRS strategy and category-based decisions before you submit a profile.",
  },
  {
    slug: "canada-immigration-news",
    label: "Canada Immigration News",
    title: "Recent changes, explained for applicants",
    description: "Follow the latest federal immigration announcements with clear explanations of what changed, who may be affected and what to check next.",
  },
  {
    slug: "canada-immigration-2027",
    label: "Canada Immigration 2027",
    title: "Canada’s 2027 immigration plan and policy changes",
    description: "Understand the 2027–2029 targets and the policy changes that may affect your next immigration step.",
  },
  {
    slug: "choosing-a-consultant",
    label: "Choosing a Consultant",
    title: "Choose an authorized immigration representative with confidence",
    description: "Check credentials, compare service scope and fees, and prepare questions before hiring an immigration representative.",
  },
  {
    slug: "permanent-residence",
    label: "Permanent residence",
    title: "Choose a permanent residence route that fits",
    description: "Understand Canada’s permanent residence pathways, current measures and the evidence each route requires.",
  },
  {
    slug: "regional-immigration",
    label: "Regional immigration",
    title: "Build a plan around the community you choose",
    description: "Explore community-led and regional pathways, local employer requirements and the settlement commitment behind each route.",
  },
  {
    slug: "brampton-immigration",
    label: "Brampton Immigration",
    title: "Local questions. Clear immigration steps.",
    description: "Practical guides for Brampton and Peel residents, students, families and employers navigating Canadian immigration programs.",
  },
  {
    slug: "work-permits",
    label: "Work permits & PR",
    title: "Work in Canada, then plan what comes next",
    description: "Compare work permit options, employer requirements and routes that may connect temporary status to permanent residence.",
  },
  {
    slug: "study-permits",
    label: "Study permits & student pathways",
    title: "Study with the next chapter in view",
    description: "Plan the study permit, school evidence and post-graduation options as one connected pathway.",
  },
  {
    slug: "family-sponsorship",
    label: "Family sponsorship",
    title: "Bring the people who matter closer",
    description: "Explore sponsorship planning with a clear view of evidence, eligibility and the route ahead.",
  },
  {
    slug: "provincial-nominee-programs",
    label: "Provincial nominee programs",
    title: "Compare provinces before you commit",
    description: "Use a practical lens for provincial streams, employer pathways and the details that make a route defensible.",
  },
  {
    slug: "employer-immigration",
    label: "Employer immigration",
    title: "Build a workforce pathway that holds up",
    description: "Research LMIA and employer-led programs with documentation, compliance and timing in the same frame.",
  },
  {
    slug: "visitor-visas",
    label: "Visitor visas & travel",
    title: "Prepare the temporary visit carefully",
    description: "Make the purpose of travel, ties and supporting evidence easy for a decision-maker to understand.",
  },
  {
    slug: "refusals",
    label: "Refusals & appeals",
    title: "Read the decision before choosing the response",
    description: "Turn refusal reasons and procedural concerns into a measured plan for what to do next.",
  },
  {
    slug: "immigration-guides",
    label: "Immigration planning guides",
    title: "Choose guidance that fits the file",
    description: "Practical research for selecting a representative, organizing a case and making the next conversation useful.",
  },
];

const CATEGORY_BY_SLUG = Object.fromEntries(BLOG_CATEGORIES.map((category) => [category.slug, category]));

/** Category slug used when no category is requested, or an unknown one is. */
export const ALL_BLOG_CATEGORY = "all";
export const BLOG_SORT_NEWEST = "newest";
export const BLOG_SORT_OLDEST = "oldest";
export const DEFAULT_BLOG_SORT = BLOG_SORT_NEWEST;

/**
 * The research posts in `src/data/blog-research.js` carry their own editorial
 * category label; this maps each label onto one of the tabs above. Kept at
 * module scope because both `getBlogPosts` and the article route need it.
 */
const RESEARCH_CATEGORY_SLUG = {
  "Canada Immigration": "immigration-guides",
  "Canada Immigration 2027": "canada-immigration-2027",
  "Canada Immigration News": "canada-immigration-news",
  "Choosing a Consultant": "choosing-a-consultant",
  "Refusals & Appeals": "refusals",
  "Permanent Residence": "permanent-residence",
  "Regional Immigration": "regional-immigration",
  "Express Entry": "express-entry",
  "Provincial Nominee Programs": "provincial-nominee-programs",
  "Work Permits": "work-permits",
  "Employer Immigration": "employer-immigration",
  "Study to Work": "study-permits",
  "Study Permits": "study-permits",
  "Visitor Visas": "visitor-visas",
  "Family Sponsorship": "family-sponsorship",
  "Processing Times": "immigration-guides",
  "Citizenship": "immigration-guides",
  "Brampton Immigration": "brampton-immigration",
};

/** Resolve a research post's editorial label to a tab slug. */
export function researchCategorySlug(label) {
  return RESEARCH_CATEGORY_SLUG[label] || "immigration-guides";
}

/** The tab definition (label, title, description) behind a slug. */
export function getBlogCategory(slug) {
  return CATEGORY_BY_SLUG[slug] || null;
}

const BLOG_IMAGE_BY_FILE = {
  "blog__canada-visitor-visa-refused.md": {
    src: "/images/pages/travel-passport.webp",
    alt: "Passport and travel documents prepared for a Canadian visitor visa application",
  },
  "blog__canada-work-permit-types.md": {
    src: "/images/pages/workers.webp",
    alt: "Workers reviewing a plan for employment in Canada",
  },
  "blog__express-entry-beginners-guide.md": {
    src: "/images/pages/calculator.webp",
    alt: "Calculator and notes used to plan an Express Entry profile",
  },
  "blog__express-entry-category-based-selection.md": {
    src: "/images/pages/documents.webp",
    alt: "Organized immigration documents ready for a category-based selection review",
  },
  "blog__crs-score-canada.md": {
    src: "/images/pages/canada-flag.webp",
    alt: "Canadian flag representing a permanent residence planning decision",
  },
  "blog__express-entry-vs-pnp.md": {
    src: "/images/pages/city-skyline.webp",
    alt: "Canadian city skyline used to compare federal and provincial immigration routes",
  },
  "blog__choose-brampton-immigration-consultant.md": {
    src: "/images/pages/office-meeting.webp",
    alt: "Immigration consultation meeting in a professional office",
  },
  "blog__choose-immigration-consultant-canada.md": {
    src: "/images/pages/team-laptops.webp",
    alt: "Consulting team collaborating on a Canadian immigration file",
  },
  "blog__immigration-refusal-canada.md": {
    src: "/images/pages/meeting-whiteboard.webp",
    alt: "Team reviewing evidence and next steps after an immigration refusal",
  },
  "blog__international-student-to-canadian-pr.md": {
    src: "/images/pages/students-study.webp",
    alt: "International students studying together while planning their Canadian future",
  },
  "blog__lmia-canada-explained.md": {
    src: "/images/pages/business-team.webp",
    alt: "Business team discussing an employer immigration plan",
  },
  "blog__ontario-pnp.md": {
    src: "/images/pages/toronto-skyline.webp",
    alt: "Toronto skyline representing an Ontario provincial nominee pathway",
  },
  "blog__spousal-sponsorship-canada.md": {
    src: "/images/pages/couple.webp",
    alt: "Couple planning a family sponsorship application together",
  },
  "blog__work-permit-to-pr-canada.md": {
    src: "/images/pages/handshake.webp",
    alt: "Professional handshake representing a work permit to permanent residence plan",
  },
};

const BLOG_IMAGE_BY_CATEGORY = {
  "canada-immigration-news": {
    src: "/images/blog/canada-visitor-record-airport-waiting.webp",
    alt: "Canadian immigration documents being reviewed as policy updates are considered",
  },
  "permanent-residence": {
    src: "/images/blog/toronto-newcomer.webp",
    alt: "Newcomer in Toronto planning a route to Canadian permanent residence",
  },
  "regional-immigration": {
    src: "/images/blog/small-town.webp",
    alt: "Small Canadian town representing regional immigration pathways",
  },
  "express-entry": {
    src: "/images/pages/documents.webp",
    alt: "Organized immigration documents prepared for an Express Entry review",
  },
  "work-permits": {
    src: "/images/pages/workers.webp",
    alt: "Workers reviewing a Canadian employment and immigration plan",
  },
  "study-permits": {
    src: "/images/pages/students-study.webp",
    alt: "International students planning their studies and future in Canada",
  },
  "family-sponsorship": {
    src: "/images/pages/family.webp",
    alt: "Family planning a Canadian sponsorship pathway together",
  },
  "provincial-nominee-programs": {
    src: "/images/pages/canada-flag.webp",
    alt: "Canadian flag representing a provincial immigration pathway",
  },
  "employer-immigration": {
    src: "/images/pages/business-team.webp",
    alt: "Business team reviewing an employer immigration plan",
  },
  "visitor-visas": {
    src: "/images/pages/travel-passport.webp",
    alt: "Passport and travel documents prepared for a Canadian visit",
  },
  refusals: {
    src: "/images/pages/meeting-whiteboard.webp",
    alt: "Team reviewing an immigration refusal and the next steps",
  },
  "immigration-guides": {
    src: "/images/pages/office-meeting.webp",
    alt: "Immigration consultation meeting about a Canadian pathway",
  },
};

/**
 * Research posts need a slug-level cover rather than the category fallback:
 * several current posts share a category, and using one category image made
 * the blog grid look like the same article repeated across every card.
 * All covers are local image assets so the listing does not depend on remote
 * image hosts or runtime downloads.
 */
const BLOG_IMAGE_BY_RESEARCH_SLUG = {
  "move-to-canada-from-uk-nurses-doctors-trades": {
    src: "/images/blog/move-to-canada-from-uk-nurses-doctors-trades.jpg",
    alt: "Nurse in a UK hospital corridor with a red London bus visible outside",
    socialSrc: "/images/blog/move-to-canada-from-uk-nurses-doctors-trades.jpg",
    socialAlt: "A UK nurse in a London hospital corridor, representing healthcare professionals planning a move to Canada",
    socialType: "image/jpeg",
  },
  "brampton-oinp-earnings-2026": {
    src: "/images/blog/brampton-oinp-earnings-2026.webp",
    alt: "Hands reviewing paperwork together for an Ontario immigration application",
    socialSrc: "/images/blog/brampton-oinp-earnings-2026.jpg",
    socialAlt: "Applicants reviewing documents together",
    socialType: "image/jpeg",
  },
  "brampton-oinp-integrity-orders-2026": {
    src: "/images/blog/brampton-oinp-integrity-orders-2026.webp",
    alt: "Two colleagues carefully reviewing official-looking paperwork",
    socialSrc: "/images/blog/brampton-oinp-integrity-orders-2026.jpg",
    socialAlt: "Colleagues reviewing paperwork",
    socialType: "image/jpeg",
  },
  "canada-immigration-representative-penalties-2026": {
    src: "/images/blog/canada-immigration-representative-penalties-2026.webp",
    alt: "A worker reading an important document at a desk",
    socialSrc: "/images/blog/canada-immigration-representative-penalties-2026.jpg",
    socialAlt: "A worker reviewing paperwork",
    socialType: "image/jpeg",
  },
  "canadian-citizenship-by-descent-bill-c3": {
    src: "/images/blog/canadian-citizenship-by-descent-bill-c3.webp",
    alt: "Three generations of a family sharing a moment at home",
    socialSrc: "/images/blog/canadian-citizenship-by-descent-bill-c3.jpg",
    socialAlt: "Three generations together at home",
    socialType: "image/jpeg",
  },
  "super-visa-income-rule-2026": {
    src: "/images/blog/super-visa-income-rule-2026.webp",
    alt: "Grandparents and a younger family member smiling together outdoors",
    socialSrc: "/images/blog/super-visa-income-rule-2026.jpg",
    socialAlt: "A multigenerational family outdoors",
    socialType: "image/jpeg",
  },
  "international-student-coop-permit-2026": {
    src: "/images/blog/international-student-coop-permit-2026.webp",
    alt: "International students working together in a classroom",
    socialSrc: "/images/blog/international-student-coop-permit-2026.jpg",
    socialAlt: "Students collaborating in class",
    socialType: "image/jpeg",
  },
  "settlement-services-economic-pr-2026": {
    src: "/images/blog/settlement-services-economic-pr-2026.webp",
    alt: "A family arranging boxes after moving into a new home",
    socialSrc: "/images/blog/settlement-services-economic-pr-2026.jpg",
    socialAlt: "Family settling into a new home",
    socialType: "image/jpeg",
  },
  "haiti-sudan-work-permit-renewal-2027": {
    src: "/images/blog/haiti-sudan-work-permit-renewal-2027.webp",
    alt: "Family sharing a joyful moment together at home",
    socialSrc: "/images/blog/haiti-sudan-work-permit-renewal-2027.jpg",
    socialAlt: "Family together at home",
    socialType: "image/jpeg",
  },
  "canada-pr-admissions-2025-report": {
    src: "/images/blog/canada-pr-admissions-2025-report.webp",
    alt: "Toronto skyline in daylight representing Canada’s permanent-resident system",
    socialSrc: "/images/blog/canada-pr-admissions-2025-report.jpg",
    socialAlt: "Toronto city skyline",
    socialType: "image/jpeg",
  },
  "canada-temporary-resident-arrivals-2025": {
    src: "/images/blog/canada-temporary-resident-arrivals-2025.webp",
    alt: "Travellers walking through a bright airport terminal",
    socialSrc: "/images/blog/canada-temporary-resident-arrivals-2025.jpg",
    socialAlt: "Travellers in an airport terminal",
    socialType: "image/jpeg",
  },
  "canada-ebola-immigration-measures-2027": {
    src: "/images/blog/canada-ebola-immigration-measures-2027.webp",
    alt: "Passengers walking through an airport terminal",
    socialSrc: "/images/blog/canada-ebola-immigration-measures-2027.jpg",
    socialAlt: "Passengers in an airport terminal",
    socialType: "image/jpeg",
  },
  "brampton-express-entry-researchers-november-2026": {
    src: "/images/blog/brampton-researchers-express-entry-november-2026.webp",
    alt: "A researcher examining a chemical formula on a laptop in a laboratory",
    socialSrc: "/images/blog/brampton-researchers-express-entry-november-2026.jpg",
    socialAlt: "A researcher working at a laboratory computer",
    socialType: "image/jpeg",
  },
  "brampton-ontario-redi-program-eligibility-2027": {
    src: "/images/blog/ontario-redi-2026-2027.webp",
    alt: "A snow-covered church in Greater Sudbury, an Ontario REDI partner community",
    socialSrc: "/images/blog/ontario-redi-2026-2027.jpg",
    socialAlt: "A snow-covered Greater Sudbury church representing an Ontario regional community",
    socialType: "image/jpeg",
  },
  "brampton-ircc-restoration-fees-december-2026": {
    src: "/images/blog/brampton-ircc-restoration-fees-december-2026.webp",
    alt: "A person reviewing paperwork at a desk while planning an immigration application",
    socialSrc: "/images/blog/brampton-ircc-restoration-fees-december-2026.jpg",
    socialAlt: "Paperwork being reviewed before a Canadian immigration application is submitted",
    socialType: "image/jpeg",
  },
  "iec-2027-season-preparation": {
    src: "/images/blog/iec-2027-season-preparation.webp",
    alt: "A travel backpack resting on a suitcase inside an airport terminal",
    socialSrc: "/images/blog/iec-2027-season-preparation.jpg",
    socialAlt: "Luggage at an airport representing preparation for an international work and travel program",
    socialType: "image/jpeg",
  },
  "iec-2027-working-holiday-job-offer-draws": {
    src: "/images/blog/iec-2027-working-holiday-job-offer.webp",
    alt: "A candidate and small business owner reviewing a job offer in a Canadian winter setting",
    socialSrc: "/images/blog/iec-2027-working-holiday-job-offer.jpg",
    socialAlt: "A job candidate and employer discussing an offer, illustrating the IEC Working Holiday job-offer draws",
    socialType: "image/jpeg",
  },
  "manitoba-entrepreneur-pathway-2026-requirements": {
    src: "/images/blog/manitoba-entrepreneur-pathway.webp",
    alt: "A small business owner reviewing financial papers with an adviser in a shop",
    socialSrc: "/images/blog/manitoba-entrepreneur-pathway.jpg",
    socialAlt: "A business owner and adviser reviewing business plans for a Manitoba entrepreneur pathway",
    socialType: "image/jpeg",
  },
  "alberta-aaip-regulated-profession-points-december-2026": {
    src: "/images/blog/alberta-aaip-professional-occupation.webp",
    alt: "An engineer reviewing blueprints with Calgary’s skyline in the background",
    socialSrc: "/images/blog/alberta-aaip-professional-occupation.jpg",
    socialAlt: "An engineer with blueprints and a Calgary skyline, representing Alberta regulated professions",
    socialType: "image/jpeg",
  },
  "express-entry-researchers-category-noc-41200-2026": {
    src: "/images/blog/express-entry-researcher-noc-41200.webp",
    alt: "A university professor holding a document during a discussion in an academic workspace",
    socialSrc: "/images/blog/express-entry-researcher-noc-41200.jpg",
    socialAlt: "A professor and colleague reviewing a document, illustrating the Express Entry researcher update",
    socialType: "image/jpeg",
  },
  "francophone-immigration-outside-quebec-targets-2027-2029": {
    src: "/images/blog/francophone-immigration-outside-quebec.webp",
    alt: "A newcomer family speaking with a community volunteer in a welcoming community space",
    socialSrc: "/images/blog/francophone-immigration-outside-quebec.jpg",
    socialAlt: "A family talking with a community volunteer, illustrating French-speaking settlement outside Quebec",
    socialType: "image/jpeg",
  },
  "bc-pnp-november-26-2026-invitations": {
    src: "/images/blog/bc-pnp-november-2026-round.webp",
    alt: "Vancouver skyline and coastline in British Columbia",
    socialSrc: "/images/blog/bc-pnp-november-2026-round.jpg",
    socialAlt: "Vancouver coastline representing a British Columbia immigration pathway",
    socialType: "image/jpeg",
  },
  "alberta-aaip-november-2026-update": {
    src: "/images/blog/alberta-aaip-november-2026-update.webp",
    alt: "Calgary skyline at sunrise in Alberta",
    socialSrc: "/images/blog/alberta-aaip-november-2026-update.jpg",
    socialAlt: "Calgary skyline representing Alberta immigration program updates",
    socialType: "image/jpeg",
  },
  "cbsa-rabc-telephone-reporting-december-2026": {
    src: "/images/blog/cbsa-rabc-telephone-reporting-december-2026.webp",
    alt: "A canoe crossing a remote Canadian lake surrounded by autumn trees",
    socialSrc: "/images/blog/cbsa-rabc-telephone-reporting-december-2026.jpg",
    socialAlt: "Remote lake crossing illustrating the need to check CBSA reporting instructions",
    socialType: "image/jpeg",
  },
  "ontario-workforce-priority-december-1-2026-brampton": {
    src: "/images/blog/ontario-workforce-priority-december-2026.webp",
    alt: "A healthcare worker and technical worker talk with a business professional in a modern workplace",
    socialSrc: "/images/blog/ontario-workforce-priority-december-2026.jpg",
    socialAlt: "Healthcare and technical workers meet with a business professional in a modern office",
    socialType: "image/jpeg",
  },
  "canada-study-permit-cap-2027-pal-tal-instructions": {
    src: "/images/blog/study-permit-cap-2027-students.webp",
    alt: "Students studying together at a classroom table",
    socialSrc: "/images/blog/study-permit-cap-2027-students.jpg",
    socialAlt: "Students studying together as Canada sets its 2027 study permit cap",
    socialType: "image/jpeg",
  },
  "bc-pnp-draw-december-3-2026": {
    src: "/images/blog/bc-pnp-december-2026.webp",
    alt: "Vancouver buildings and waterfront in British Columbia",
    socialSrc: "/images/blog/bc-pnp-december-2026.jpg",
    socialAlt: "Vancouver waterfront representing a British Columbia immigration update",
    socialType: "image/jpeg",
  },
  "manitoba-mpnp-draw-285-december-3-2026": {
    src: "/images/blog/manitoba-mpnp-draw-285.webp",
    alt: "Downtown Winnipeg buildings beneath a cloudy sky",
    socialSrc: "/images/blog/manitoba-mpnp-draw-285.jpg",
    socialAlt: "A Manitoba cityscape representing the province’s latest MPNP draw",
    socialType: "image/jpeg",
  },
  "alberta-aaip-draw-december-1-2026": {
    src: "/images/blog/alberta-aaip-december-2026.webp",
    alt: "Calgary high-rises representing Alberta’s latest immigration selection",
    socialSrc: "/images/blog/alberta-aaip-december-2026.jpg",
    socialAlt: "Calgary skyline representing an Alberta Opportunity Stream draw",
    socialType: "image/jpeg",
  },
  "new-brunswick-strategic-initiative-residency-december-2026": {
    src: "/images/blog/new-brunswick-francophone-pathway.webp",
    alt: "A classroom chalkboard representing Francophone learning and community pathways",
    socialSrc: "/images/blog/new-brunswick-francophone-pathway.jpg",
    socialAlt: "Classroom chalkboard representing New Brunswick’s Francophone pathways",
    socialType: "image/jpeg",
  },
  "newfoundland-immigration-draw-december-1-2026": {
    src: "/images/blog/newfoundland-immigration-draw.webp",
    alt: "Ships at a Newfoundland harbour after sunset",
    socialSrc: "/images/blog/newfoundland-immigration-draw.jpg",
    socialAlt: "Newfoundland harbour representing a provincial immigration update",
    socialType: "image/jpeg",
  },
  "yukon-nominee-program-2027-intake": {
    src: "/images/blog/yukon-pnp-2027-intake.webp",
    alt: "Snow-covered Canadian Rockies evergreens and mountain peaks, used as an illustrative winter landscape for the Yukon program article",
    socialSrc: "/images/blog/yukon-pnp-2027-intake.jpg",
    socialAlt: "Illustrative snowy Canadian mountain landscape; the photograph is not of Yukon",
    socialType: "image/jpeg",
  },
  "pei-pnp-aip-15-day-application-deadline": {
    src: "/images/blog/pei-pnp-15-day-deadline-2026.webp",
    alt: "Covehead Harbour Lighthouse on Prince Edward Island under a clear sky",
    socialSrc: "/images/blog/pei-pnp-15-day-deadline-2026.jpg",
    socialAlt: "Prince Edward Island lighthouse representing PEI immigration updates",
    socialType: "image/jpeg",
  },
  "trpr-open-work-permit-deadline-2026": {
    src: "/images/blog/trpr-open-work-permit-deadline-2026.webp",
    alt: "A professional reviewing paperwork beside a laptop, illustrating work-permit document preparation",
    socialSrc: "/images/blog/trpr-open-work-permit-deadline-2026.jpg",
    socialAlt: "A person reviewing paperwork at a desk",
    socialType: "image/jpeg",
  },
  "newfoundland-immigration-draw-december-7-2026": {
    src: "/images/blog/newfoundland-immigration-draw-december-7-2026.webp",
    alt: "St. John’s harbour in winter twilight, used as an illustration for the December 7 provincial invitation update",
    socialSrc: "/images/blog/newfoundland-immigration-draw-december-7-2026.jpg",
    socialAlt: "St. John’s harbour representing a Newfoundland and Labrador immigration update",
    socialType: "image/jpeg",
  },
  "bc-pnp-draw-december-10-2026": {
    src: "/images/blog/bc-pnp-draw-december-10-2026.webp",
    alt: "Vancouver’s waterfront and skyline in daylight",
    heroSrc: "/images/pages/vancouver-harbour.webp",
    heroAlt: "Boats and city skyline along Vancouver harbour",
    socialSrc: "/images/blog/bc-pnp-draw-december-10-2026.jpg",
    socialAlt: "Vancouver waterfront representing the BC PNP’s December 10 invitation update",
    socialType: "image/jpeg",
  },
  "canada-holiday-travel-entry-checklist-2026": {
    src: "/images/blog/canada-holiday-travel-entry-checklist-2026.webp",
    alt: "Travellers with luggage wait inside an airport terminal",
    heroSrc: "/images/blog/canada-visitor-record-airport-waiting.webp",
    heroAlt: "A traveller waits in an airport terminal before boarding",
    socialSrc: "/images/blog/canada-holiday-travel-entry-checklist-2026.jpg",
    socialAlt: "Travellers waiting with luggage in an airport terminal",
    socialType: "image/jpeg",
  },
  "express-entry-cec-invitation-review-december-2026": {
    src: "/images/blog/express-entry-cec-invitation-notice-2026.webp",
    alt: "A man reads printed papers beside an open laptop",
    heroSrc: "/images/blog/express-entry-cec-invitation-notice-2026.webp",
    heroAlt: "A man reviews printed papers beside an open laptop; illustrative image",
    socialSrc: "/images/blog/express-entry-cec-invitation-notice-2026.jpg",
    socialAlt: "A man reads printed papers beside an open laptop",
    socialType: "image/jpeg",
  },
  "lmia-job-bank-job-match-december-2026": {
    src: "/images/blog/lmia-job-match-removed-2026.webp",
    alt: "A job candidate speaks with an interviewer at a desk",
    heroSrc: "/images/blog/lmia-job-match-removed-2026.webp",
    heroAlt: "Candidate and interviewer discuss a job in an office",
    socialSrc: "/images/blog/lmia-job-match-removed-2026.jpg",
    socialAlt: "Job interview representing employer recruitment requirements",
    socialType: "image/jpeg",
  },
  "humanitarian-compassionate-pr-2027-canada": {
    src: "/images/blog/humanitarian-pr-2027.webp",
    alt: "People carefully reviewing papers together at a desk",
    socialSrc: "/images/blog/humanitarian-pr-2027.jpg",
    socialAlt: "People reviewing documents together",
    socialType: "image/jpeg",
  },
  "family-pr-transition-spaces-2027-canada": {
    src: "/images/blog/in-canada-family-pr-2027.webp",
    alt: "A family embracing at home beside a bright window",
    socialSrc: "/images/blog/in-canada-family-pr-2027.jpg",
    socialAlt: "A family sharing a warm embrace at home",
    socialType: "image/jpeg",
  },
  "brampton-stem-express-entry-draw-2026": {
    src: "/images/blog/brampton-stem-express-entry-2026.webp",
    alt: "Two science professionals working at computer stations in a laboratory",
    socialSrc: "/images/blog/brampton-stem-express-entry-2026.jpg",
    socialAlt: "Science professionals working at computer stations in a laboratory",
    socialType: "image/jpeg",
  },
  "express-entry-french-language-draw-november-2026": {
    src: "/images/blog/express-entry-french-language-draw-2026.webp",
    alt: "A learner reviewing French-language books in a bookstore",
    socialSrc: "/images/blog/express-entry-french-language-draw-2026.jpg",
    socialAlt: "A learner reviewing French-language books in a bookstore",
    socialType: "image/jpeg",
  },
  "protected-persons-pr-initiative-canada-2026": {
    src: "/images/blog/protected-persons-pr-initiative-2026.webp",
    alt: "A family walking together along a waterfront boardwalk",
    socialSrc: "/images/blog/protected-persons-pr-initiative-2026.jpg",
    socialAlt: "A family walking together along a waterfront boardwalk",
    socialType: "image/jpeg",
  },
  "how-to-choose-immigration-consultant-brampton": {
    src: "/images/blog/brampton-immigration-consultant-checklist-canadian-flag.webp",
    alt: "An immigration consultant points to a checklist with a large Canadian flag behind the desk",
    socialSrc: "/images/blog/brampton-immigration-consultant-checklist-canadian-flag.jpg",
    socialType: "image/jpeg",
  },
  "canada-immigration-levels-plan-2027-2029": {
    src: "/images/blog/canada-immigration-levels-plan-2027-2029-flag-parliament-hill.webp",
    alt: "A large Canadian flag flies in front of the Peace Tower on Ottawa’s Parliament Hill",
    socialSrc: "/images/blog/canada-immigration-levels-plan-2027-2029-flag-parliament-hill.jpg",
    socialType: "image/jpeg",
  },
  "express-entry-high-wage-crs-points-november-2026": {
    src: "/images/blog/canadian-experience-class-2026-requirements.jpg",
    alt: "Canadian work experience documents for an Express Entry profile",
  },
  "canada-asylum-process-changes-november-2026": {
    src: "/images/blog/canada-status-restoration-application-documents.webp",
    alt: "Immigration application documents arranged for careful review",
  },
  "canada-pr-transition-measures-2027-in-canada-workers": {
    src: "/images/blog/toronto-newcomer.webp",
    alt: "Newcomer in Toronto representing people already building a life in Canada",
  },
  "canada-immigration-levels-plan-2026": {
    src: "/images/blog/canada-flag-office.webp",
    alt: "Canadian flag representing the national immigration levels plan",
  },
  "express-entry-canada-2026-categories": {
    src: "/images/blog/pr-application-form.webp",
    alt: "Organized immigration documents prepared for Express Entry category selection",
  },
  "crs-score-canada-how-to-improve": {
    src: "/images/blog/city-night.webp",
    alt: "Canadian city skyline representing an Express Entry CRS planning decision",
  },
  "canada-passport-ranks-sixth-2026": {
    src: "/images/blog/canada-passport-ranks-sixth-2026.webp",
    alt: "Traveller holding a Canadian passport in an airport terminal, with the Toronto skyline beyond",
    heroSrc: "/images/blog/canada-passport-ranks-sixth-2026.webp",
    heroAlt: "A Canadian passport and travel documents in an airport setting",
    socialSrc: "/images/blog/canada-passport-ranks-sixth-2026.jpg",
    socialAlt: "Traveller holding a Canadian passport in an airport terminal",
    socialType: "image/jpeg",
  },
  "how-to-apply-for-express-entry-2026": {
    src: "/images/blog/how-to-apply-express-entry-2026.webp",
    alt: "Skilled worker reviewing Express Entry application documents beside a laptop in Toronto",
    heroSrc: "/images/blog/how-to-apply-express-entry-2026.webp",
    heroAlt: "A newcomer preparing immigration paperwork at a laptop",
    socialSrc: "/images/blog/how-to-apply-express-entry-2026.jpg",
    socialAlt: "Skilled worker preparing Express Entry application documents",
    socialType: "image/jpeg",
  },
  "labour-market-integration-factor-crs": {
    src: "/images/blog/labour-market-integration-factor-crs.webp",
    alt: "Job candidate and manager reviewing a Canadian employment offer together",
    heroSrc: "/images/blog/labour-market-integration-factor-crs.webp",
    heroAlt: "A job candidate discussing an employment offer with a manager",
    socialSrc: "/images/blog/labour-market-integration-factor-crs.jpg",
    socialAlt: "Candidate and manager reviewing a job offer in Canada",
    socialType: "image/jpeg",
  },
  "how-to-increase-crs-score": {
    src: "/images/blog/how-to-increase-crs-score.webp",
    alt: "Newcomer reviewing a rising CRS score chart with language study materials and a calculator",
    heroSrc: "/images/blog/how-to-increase-crs-score.webp",
    heroAlt: "A candidate planning ways to strengthen an Express Entry profile",
    socialSrc: "/images/blog/how-to-increase-crs-score.jpg",
    socialAlt: "Express Entry candidate reviewing a score chart and study notes",
    socialType: "image/jpeg",
  },
  "express-entry-proof-of-funds": {
    src: "/images/blog/express-entry-proof-of-funds.webp",
    alt: "Family reviewing savings documents and a calculator while planning a move to Canada",
    heroSrc: "/images/blog/express-entry-proof-of-funds.webp",
    heroAlt: "A family organizing financial documents for an immigration application",
    socialSrc: "/images/blog/express-entry-proof-of-funds.jpg",
    socialAlt: "Family reviewing financial documents for an Express Entry application",
    socialType: "image/jpeg",
  },
  "express-entry-category-based-draws": {
    src: "/images/blog/express-entry-category-based-draws.webp",
    alt: "Skilled professionals representing healthcare, research, teaching, trades and transport in Canada",
    heroSrc: "/images/blog/express-entry-category-based-draws.webp",
    heroAlt: "A diverse group of skilled professionals in a Canadian city",
    socialSrc: "/images/blog/express-entry-category-based-draws.jpg",
    socialAlt: "Professionals from occupations featured in Canada's Express Entry categories",
    socialType: "image/jpeg",
  },
  "canada-immigration-news-monthly-ircc-update": {
    src: "/images/blog/financial-district.webp",
    alt: "Canadian financial district representing current immigration news and policy updates",
  },
  "canada-pr-pathways-2026": {
    src: "/images/blog/toronto-newcomer.webp",
    alt: "Newcomer enjoying Toronto while considering Canadian permanent residence pathways",
  },
  "new-pr-pathways-canada-2026": {
    src: "/images/blog/financial-district.webp",
    alt: "Canadian financial district representing immigration and permanent residence planning",
    socialSrc: getDynamicShareImageUrl("/blog/new-pr-pathways-canada-2026"),
    socialAlt: "New PR pathways in Canada 2026, explained by Commonwealth Migration Group",
    socialType: "image/png",
  },
  "provincial-nominee-program-canada-2026": {
    src: "/images/blog/quebec-city.webp",
    alt: "Quebec City representing provincial nominee program options across Canada",
  },
  "rural-community-immigration-pilot-canada": {
    src: "/images/blog/rural-community-immigration-program-north-bay-2027.webp",
    alt: "Aerial view of North Bay, Ontario, showing residential areas, rail lines and the lakeshore",
    heroSrc: "/images/blog/rural-community-immigration-program-north-bay-2027.webp",
    heroAlt: "Aerial view of North Bay, Ontario, one of the communities in the rural immigration program",
    socialSrc: "/images/blog/rural-community-immigration-program-north-bay-2027.jpg",
    socialAlt: "North Bay, Ontario, viewed from above",
    socialType: "image/jpeg",
  },
  "atlantic-immigration-program-guide": {
    src: "/images/blog/bridge-at-dusk.webp",
    alt: "Bridge representing the journey through an Atlantic immigration pathway",
  },
  "canada-work-permit-types-2026": {
    src: "/images/blog/city-walk.webp",
    alt: "People moving through a Canadian city while planning work permit options",
  },
  "work-permit-job-loss-canada": {
    src: "/images/blog/maintained-status-work-permit-extension-canada.webp",
    alt: "Worker reviewing work permit documents while planning a change of employment in Canada",
  },
  "lmia-canada-explained": {
    src: "/images/blog/calgary-skyline.webp",
    alt: "Canadian business district representing an LMIA employer immigration plan",
  },
  "pgwp-canada-2026": {
    src: "/images/blog/toronto-newcomer.webp",
    alt: "Newcomer enjoying Toronto while planning post-graduation work in Canada",
  },
  "canada-study-permit-2026": {
    src: "/images/pages/students-study.webp",
    alt: "Students planning a Canadian study permit pathway",
  },
  "canada-visitor-visa-documents-refusal": {
    src: "/images/blog/mountain-lake.webp",
    alt: "Canadian mountain lake representing a planned visitor trip",
  },
  "canada-super-visa-2026": {
    src: "/images/blog/maple-leaves.webp",
    alt: "Canadian maple leaves representing a family visit and Super Visa plan",
  },
  "spousal-sponsorship-canada-2026": {
    src: "/images/pages/couple.webp",
    alt: "Couple planning a Canadian spousal sponsorship application",
  },
  "parents-grandparents-program-canada": {
    src: "/images/pages/family.webp",
    alt: "Family planning a parents and grandparents sponsorship pathway",
  },
  "canada-immigration-processing-times": {
    src: "/images/blog/ircc-processing-times-planner.webp",
    alt: "A hand marks a date on a desk calendar",
  },
  "canada-citizenship-requirements": {
    src: "/images/blog/canada-flag-office.webp",
    alt: "Canadian flag representing Canadian citizenship requirements",
  },
  "pr-card-renewal-canada": {
    src: "/images/blog/pr-application-form.webp",
    alt: "Permanent residence application form representing a Canadian PR card renewal plan",
  },
  "what-delays-canada-immigration-application": {
    src: "/images/blog/prairie-silos.webp",
    alt: "Prairie landscape representing the patience and preparation needed for an immigration application",
  },
  "express-entry-french-language-category-2026": {
    src: "/images/blog/express-entry-french-language-category-2026.webp",
    alt: "French-language study notes and Canadian immigration documents for Express Entry",
  },
  "canadian-experience-class-2026-requirements": {
    src: "/images/blog/canadian-experience-class-2026-requirements.webp",
    alt: "Canadian work documents prepared for a Canadian Experience Class review",
  },
  "express-entry-proof-of-funds-2026": {
    src: "/images/blog/express-entry-proof-of-funds-2026.webp",
    alt: "Bank statement and calculator used to review Express Entry proof of funds",
  },
  "express-entry-profile-expiry-what-to-do": {
    src: "/images/blog/express-entry-profile-expiry-what-to-do.webp",
    alt: "Calendar and immigration profile documents prepared before an Express Entry profile expires",
  },
  "express-entry-oinp-changes-2026": {
    src: "/images/blog/financial-district.webp",
    alt: "Toronto financial district representing federal and Ontario immigration policy changes",
  },
  "ontario-pnp-2026-oinp-updates": {
    src: "/images/blog/ontario-pnp-2026-oinp-updates.webp",
    alt: "Toronto skyline representing Ontario PNP planning and OINP updates",
  },
  "alberta-advantage-immigration-program-2026": {
    src: "/images/blog/alberta-advantage-immigration-program-2026.webp",
    alt: "Calgary skyline representing Alberta Advantage Immigration Program planning",
  },
  "bc-pnp-2026-streams-priorities": {
    src: "/images/blog/bc-pnp-2026-streams-priorities.webp",
    alt: "Vancouver harbour representing British Columbia PNP streams and priorities",
  },
  "manitoba-pnp-2026-skilled-worker-guide": {
    src: "/images/blog/manitoba-pnp-2026-skilled-worker-guide.webp",
    alt: "Prairie landscape representing Manitoba skilled-worker immigration planning",
  },
  "atlantic-immigration-program-employer-checklist": {
    src: "/images/blog/atlantic-immigration-program-employer-checklist.webp",
    alt: "Atlantic Canada bridge representing an Atlantic Immigration Program employer checklist",
  },
  "francophone-community-immigration-pilot-canada": {
    src: "/images/blog/francophone-community-immigration-pilot-canada.webp",
    alt: "Canadian city at dusk representing French-speaking community immigration",
  },
  "lmia-wage-thresholds-2026": {
    src: "/images/blog/lmia-wage-thresholds-2026.webp",
    alt: "Canadian business team reviewing LMIA wage thresholds and employer documents",
  },
  "rural-lmia-temporary-measures-2026": {
    src: "/images/blog/rural-lmia-temporary-measures-2026.webp",
    alt: "Small Canadian community representing rural LMIA temporary measures",
  },
  "spouse-open-work-permit-2026": {
    src: "/images/blog/spouse-open-work-permit-2026.webp",
    alt: "Couple reviewing documents for a Canadian spousal open work permit",
  },
  "maintained-status-work-permit-extension-canada": {
    src: "/images/blog/maintained-status-work-permit-extension-canada.webp",
    alt: "Worker reviewing a Canadian work permit extension and maintained-status dates",
  },
  "restore-status-canada-worker-student": {
    src: "/images/blog/canada-status-restoration-application-documents.webp",
    alt: "Person reviewing immigration application documents at a desk",
  },
  "study-permit-pal-tal-exemption-2026": {
    src: "/images/blog/study-permit-pal-tal-exemption-2026.webp",
    alt: "Canadian university students reviewing study permit and PAL or TAL documents",
  },
  "pgwp-field-of-study-2026": {
    src: "/images/blog/pgwp-field-of-study-2026.webp",
    alt: "Graduation documents and study notes used to review PGWP field-of-study rules",
  },
  "change-dli-study-permit-canada": {
    src: "/images/blog/change-dli-study-permit-canada.webp",
    alt: "Canadian university campus representing a designated learning institution change",
  },
  "visitor-record-vs-trv-canada": {
    src: "/images/blog/canada-visitor-record-airport-waiting.webp",
    alt: "Traveler waits in an airport terminal and looks toward an aircraft",
  },
  "canada-immigration-scams-authorized-representative": {
    src: "/images/blog/canada-immigration-scams-authorized-representative.webp",
    alt: "Immigration documents and verification checklist for choosing an authorised representative",
  },
  "canada-immigration-consulting-firms": {
    src: "/images/blog/immigration-consultant-agreement-review.webp",
    alt: "Two people review and sign a document at a desk",
  },
  "top-immigration-consultants-canada": {
    src: "/images/pages/office-meeting.webp",
    alt: "Immigration consultation meeting in a professional office",
  },
  "procedural-fairness-letter-how-to-respond": {
    src: "/images/blog/brampton/procedural-fairness-letter-response-brampton.webp",
    alt: "Applicant reviewing evidence and a procedural fairness letter response",
  },
  "choosing-right-immigration-consultant-mississauga": {
    src: "/images/blog/brampton/rcic-vs-immigration-lawyer-ontario.webp",
    alt: "Two people comparing immigration advice and service options",
  },
  "express-entry-crs-changes-brampton-november-2026": {
    src: "/images/blog/brampton/express-entry-crs-changes-brampton-november-2026.webp",
    alt: "Hands sorting paperwork with a calculator and laptop on a desk",
  },
  "express-entry-2026-categories-brampton-workers": {
    src: "/images/blog/brampton/express-entry-2026-categories-brampton-workers.webp",
    alt: "Colleagues reviewing documents together at an office desk",
  },
  "low-crs-score-brampton-express-entry-options": {
    src: "/images/blog/brampton/low-crs-score-brampton-express-entry-options.webp",
    alt: "Professionals discussing a plan during a business meeting",
  },
  "oinp-workforce-priority-stream-brampton-2026": {
    src: "/images/blog/brampton/oinp-workforce-priority-stream-brampton-2026.webp",
    alt: "Toronto skyline across the water, representing Ontario immigration planning",
  },
  "oinp-employer-portal-brampton-checklist-2026": {
    src: "/images/blog/brampton/oinp-employer-portal-brampton-checklist-2026.webp",
    alt: "Four coworkers discussing documents during a business meeting",
  },
  "cec-work-experience-proof-brampton": {
    src: "/images/blog/brampton/cec-work-experience-proof-brampton.webp",
    alt: "Two coworkers working together in an office",
  },
  "study-permit-pal-tal-brampton-ontario-2026": {
    src: "/images/blog/brampton/study-permit-pal-tal-brampton-ontario-2026.webp",
    alt: "Students studying at long tables in a modern library",
  },
  "change-dli-brampton-students-2026": {
    src: "/images/blog/brampton/change-dli-brampton-students-2026.webp",
    alt: "Graduate in a cap seated among library books",
  },
  "pgwp-eligibility-brampton-2026": {
    src: "/images/blog/brampton/pgwp-eligibility-brampton-2026.webp",
    alt: "Graduate reading a book between library shelves",
  },
  "international-student-work-rules-brampton-2026": {
    src: "/images/blog/brampton/international-student-work-rules-brampton-2026.webp",
    alt: "Coworkers reviewing a work schedule on a laptop",
  },
  "spouse-open-work-permit-brampton-2026": {
    src: "/images/blog/brampton/spouse-open-work-permit-brampton-2026-landscape.webp",
    alt: "Graphic asking whether you met your spouse outside Canada, with a Canadian couple and flag",
  },
  "can-i-apply-for-pr-after-pgwp-brampton": {
    src: "/images/blog/brampton/can-i-apply-for-pr-after-pgwp-brampton.webp",
    alt: "Toronto skyline at dusk reflecting over water",
  },
  "spousal-sponsorship-inland-outland-brampton": {
    src: "/images/blog/brampton/spousal-sponsorship-inland-outland-brampton.webp",
    alt: "A smiling couple together in a modern kitchen",
  },
  "common-law-sponsorship-evidence-ontario": {
    src: "/images/blog/brampton/common-law-sponsorship-evidence-ontario.webp",
    alt: "Couple seated together in front of their home",
  },
  "invitation-letter-canada-brampton-host-checklist": {
    src: "/images/blog/brampton/invitation-letter-canada-brampton-host-checklist.webp",
    alt: "Multigenerational family gathered outside their home",
  },
  "super-visa-vs-visitor-visa-brampton-parents": {
    src: "/images/blog/super-visa-parents-grandparents-review.webp",
    alt: "Older couple reviews paperwork with a professional during a meeting",
  },
  "temporary-resident-permit-canada": {
    src: "/images/blog/temporary-resident-permit-document-review.webp",
    alt: "Businesswoman studies papers at an office desk",
  },
  "visitor-visa-refusal-officer-notes-2026-brampton": {
    src: "/images/blog/brampton/visitor-visa-refusal-officer-notes-2026-brampton.webp",
    alt: "A hand holding a passport against a plain background",
  },
  "work-permit-expiry-maintained-status-restoration-brampton": {
    src: "/images/blog/brampton/work-permit-expiry-maintained-status-restoration-brampton.webp",
    alt: "Toronto city street with traffic and tall buildings",
  },
  "lmia-for-employers-brampton-checklist-2026": {
    src: "/images/blog/brampton/lmia-for-employers-brampton-checklist-2026.webp",
    alt: "Presenter leading a team meeting around a table with laptops",
  },
  "immigration-consultant-cost-ontario-brampton": {
    src: "/images/blog/brampton/immigration-consultant-cost-ontario-brampton.webp",
    alt: "Older couple reviewing household financial documents",
  },
  "rcic-vs-immigration-lawyer-ontario": {
    src: "/images/blog/brampton/rcic-vs-immigration-lawyer-ontario.webp",
    alt: "Two people reviewing paperwork at a table",
  },
  "pr-card-renewal-brampton-residency-obligation": {
    src: "/images/blog/brampton/pr-card-renewal-brampton-residency-obligation.webp",
    alt: "Passport and boarding pass resting on a travel bag",
  },
  "citizenship-application-brampton-physical-presence": {
    src: "/images/blog/brampton/citizenship-application-brampton-physical-presence.webp",
    alt: "Black-and-white view of downtown Toronto and the CN Tower",
  },
  "procedural-fairness-letter-response-brampton": {
    src: "/images/blog/brampton/procedural-fairness-letter-response-brampton.webp",
    alt: "Colleague taking notes during an office meeting",
  },
  "brampton-international-student-housing-status-checklist": {
    src: "/images/blog/brampton/brampton-international-student-housing-status-checklist.webp",
    alt: "Toronto streetcar passing modern city buildings",
  },
};

const DEFAULT_BLOG_IMAGE = {
  src: "/images/pages/documents.webp",
  alt: "Canadian immigration documents prepared for review",
};

function readableTitle(title) {
  return title
    .replace(/:\s*research the decision before the form.*$/i, "")
    .replace(/:\s*clearer information for your next step.*$/i, "")
    .trim();
}

function categoryForPath(pathname) {
  const slug = pathname.split("/")[2];
  return CATEGORY_BY_SLUG[slug] || BLOG_CATEGORIES[BLOG_CATEGORIES.length - 1];
}

function imageForPost(page, category) {
  return BLOG_IMAGE_BY_FILE[page.file] || BLOG_IMAGE_BY_CATEGORY[category.slug] || DEFAULT_BLOG_IMAGE;
}

/** Resolve the cover used by both research cards and the article page. */
export function getResearchBlogImage(slug, categoryLabel) {
  return BLOG_IMAGE_BY_RESEARCH_SLUG[slug] || BLOG_IMAGE_BY_CATEGORY[researchCategorySlug(categoryLabel)] || DEFAULT_BLOG_IMAGE;
}

export function getBlogPosts() {
  const sourcePosts = getAllPages()
    .filter((page) => page.path.startsWith("/blog/"))
    .map((page) => {
      const category = categoryForPath(page.path);
      return {
        ...page,
        title: readableTitle(page.h1 || page.seo.title),
        category,
        image: imageForPost(page, category),
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
  const generatedPosts = RESEARCH_BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    title: post.title,
    seo: { title: `${post.title} | Commonwealth Migration Canada`, description: post.description, keywords: post.keywords.split('; ') },
    publishedAt: post.publishedAt || post.date || BLOG_PUBLISHED_AT_BY_SLUG[post.slug] || null,
    meta: { lastModified: post.updated || post.date || null },
    updatedLabel: post.updatedLabel,
    category: { slug: researchCategorySlug(post.category), label: post.category, title: post.category, description: post.description },
    image: getResearchBlogImage(post.slug, post.category),
    author: post.author,
    authorUrl: post.authorUrl,
    marketingLicensee: post.marketingLicensee,
    research: post,
  }));
  return [...sourcePosts, ...generatedPosts].sort((a, b) => a.title.localeCompare(b.title));
}

/** A single post by its `/blog/<slug>` path, or null. */
export function getBlogPostBySlug(slug) {
  return getBlogPosts().find((post) => post.path === `/blog/${slug}`) || null;
}

/** A post plus its category slug and tab definition, resolved once. */
export function getBlogPostContext(slug) {
  const post = getBlogPostBySlug(slug);
  if (!post) return null;
  const categorySlug = post.category?.slug || ALL_BLOG_CATEGORY;
  return { post, categorySlug, category: getBlogCategory(categorySlug) || post.category };
}

/**
 * Normalise a `?category=` value from the URL.
 *
 * Falls back to "all" for anything unrecognised so `?category=typo` shows the
 * full library instead of an empty panel.
 */
export function resolveBlogCategory(value) {
  const slug = String(Array.isArray(value) ? value[0] ?? "" : value ?? "").trim().toLowerCase();
  if (!slug || slug === ALL_BLOG_CATEGORY) return ALL_BLOG_CATEGORY;
  return CATEGORY_BY_SLUG[slug] ? slug : ALL_BLOG_CATEGORY;
}

/** Parse a `?page=` value, defaulting to 1 for anything unusable. */
export function resolveBlogPage(value) {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number.parseInt(String(raw ?? "1"), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

/** Normalise the sort order for the "all" blog library. */
export function resolveBlogSort(value) {
  const sort = String(Array.isArray(value) ? value[0] ?? "" : value ?? "").trim().toLowerCase();
  return sort === BLOG_SORT_OLDEST ? BLOG_SORT_OLDEST : DEFAULT_BLOG_SORT;
}

/**
 * Shareable, crawlable href for a blog view.
 *
 * The default view stays at the bare `/blog` so the canonical list URL is not
 * duplicated by a `?category=all` twin.
 */
export function blogHref({ category, page, sort } = {}) {
  const params = new URLSearchParams();
  if (category && category !== ALL_BLOG_CATEGORY) params.set("category", category);
  if (Number(page) > 1) params.set("page", String(page));
  if (sort === BLOG_SORT_OLDEST) params.set("sort", sort);
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

/**
 * Page a list of posts, clamping the requested page into range.
 *
 * Clamping matters: `?page=99` must render the last page rather than an empty
 * grid, and an out-of-range page must never produce a "Page 99 of 1" label.
 */
export function paginateBlogPosts(items = [], page = 1, perPage = 6) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (current - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    page: current,
    totalPages,
    total: items.length,
    hasPrev: current > 1,
    hasNext: current < totalPages,
  };
}

export function getBlogGroups() {
  const posts = getBlogPosts();
  return BLOG_CATEGORIES
    .map((category) => ({
      ...category,
      posts: posts.filter((post) => post.category.slug === category.slug),
    }))
    .filter((group) => group.posts.length > 0);
}

/** Sort a blog list by publication date, leaving un-dated posts last. */
export function sortBlogPosts(posts, direction = DEFAULT_BLOG_SORT) {
  return sortBlogPostsByDate(posts, direction);
}

/**
 * Editorial "newest first" order for the Canada immigration news index.
 *
 * Deliberately a curated slug list rather than a date sort: the research posts
 * carry no publish date, and this index is meant to be the *policy and timing*
 * feed — levels plans, category announcements, processing updates — not a
 * second copy of the topic library. Any slug that no longer exists is skipped
 * silently, so removing a post cannot leave a dead card behind.
 */
const NEWS_SLUGS = [
  "canada-immigration-levels-plan-2026",
  "express-entry-category-based-draws",
  "express-entry-french-language-category-2026",
  "canada-immigration-news-monthly-ircc-update",
  "provincial-nominee-program-canada-2026",
  "study-permit-pal-tal-exemption-2026",
  "lmia-wage-thresholds-2026",
  "canada-immigration-processing-times",
  "what-delays-canada-immigration-application",
];

/** The curated news feed, resolved against the full post library. */
export function getNewsPosts() {
  const posts = getBlogPosts();
  const byPath = new Map(posts.map((post) => [post.path, post]));
  return NEWS_SLUGS.map((slug) => byPath.get(`/blog/${slug}`)).filter(Boolean);
}
