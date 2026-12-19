/**
 * Article bodies for the research guides under `/blog/<slug>`.
 *
 * Split one file per post rather than a single array: each article is a few
 * hundred lines of editorial copy, and a per-post file keeps a content edit
 * reviewable in isolation and stops two writers colliding in one file.
 *
 * Metadata stays in `src/data/blog-research.js` — this module owns reading
 * content only, and is imported solely by the server-rendered article route.
 *
 * The import list is in the same order as `RESEARCH_BLOG_POSTS` so the two are
 * easy to diff. A slug present in `blog-research.js` but missing here still
 * renders — `BlogArticlePage` falls back to its per-category guidance — but the
 * page will be thin, so `npm run validate:blog-content` treats a missing body
 * as a failure.
 */

import bramptonArticles from "./brampton";
import canadaImmigrationRepresentativePenalties2026 from "./canada-immigration-representative-penalties-2026";
import canadianCitizenshipByDescentBillC3 from "./canadian-citizenship-by-descent-bill-c3";
import superVisaIncomeRule2026 from "./super-visa-income-rule-2026";
import internationalStudentCoopPermit2026 from "./international-student-coop-permit-2026";
import settlementServicesEconomicPr2026 from "./settlement-services-economic-pr-2026";
import haitiSudanWorkPermitRenewal2027 from "./haiti-sudan-work-permit-renewal-2027";
import canadaPrAdmissions2025Report from "./canada-pr-admissions-2025-report";
import canadaTemporaryResidentArrivals2025 from "./canada-temporary-resident-arrivals-2025";
import canadaEbolaImmigrationMeasures2027 from "./canada-ebola-immigration-measures-2027";
import humanitarianCompassionatePr2027Canada from "./humanitarian-compassionate-pr-2027-canada";
import familyPrTransitionSpaces2027Canada from "./family-pr-transition-spaces-2027-canada";
import expressEntryFrenchLanguageDrawNovember2026 from "./express-entry-french-language-draw-november-2026";
import protectedPersonsPrInitiativeCanada2026 from "./protected-persons-pr-initiative-canada-2026";
import canadaImmigrationLevelsPlan2027To2029 from "./canada-immigration-levels-plan-2027-2029";
import canadaAsylumProcessChangesNovember2026 from "./canada-asylum-process-changes-november-2026";
import canadaPrTransitionMeasures2027InCanadaWorkers from "./canada-pr-transition-measures-2027-in-canada-workers";
import canadaImmigrationLevelsPlan2026 from "./canada-immigration-levels-plan-2026";
import canadaImmigrationNewsMonthlyIrccUpdate from "./canada-immigration-news-monthly-ircc-update";
import canadaPrPathways2026 from "./canada-pr-pathways-2026";
import newPrPathwaysCanada2026 from "./new-pr-pathways-canada-2026";
import provincialNomineeProgramCanada2026 from "./provincial-nominee-program-canada-2026";
import ruralCommunityImmigrationPilotCanada from "./rural-community-immigration-pilot-canada";
import atlanticImmigrationProgramGuide from "./atlantic-immigration-program-guide";
import canadaWorkPermitTypes2026 from "./canada-work-permit-types-2026";
import workPermitJobLossCanada from "./work-permit-job-loss-canada";
import lmiaCanadaExplained from "./lmia-canada-explained";
import pgwpCanada2026 from "./pgwp-canada-2026";
import canadaStudyPermit2026 from "./canada-study-permit-2026";
import canadaVisitorVisaDocumentsRefusal from "./canada-visitor-visa-documents-refusal";
import canadaSuperVisa2026 from "./canada-super-visa-2026";
import spousalSponsorshipCanada2026 from "./spousal-sponsorship-canada-2026";
import parentsGrandparentsProgramCanada from "./parents-grandparents-program-canada";
import canadaImmigrationProcessingTimes from "./canada-immigration-processing-times";
import canadaCitizenshipRequirements from "./canada-citizenship-requirements";
import prCardRenewalCanada from "./pr-card-renewal-canada";
import whatDelaysCanadaImmigrationApplication from "./what-delays-canada-immigration-application";
import expressEntryFrenchLanguageCategory2026 from "./express-entry-french-language-category-2026";
import canadianExperienceClass2026Requirements from "./canadian-experience-class-2026-requirements";
import expressEntryProfileExpiryWhatToDo from "./express-entry-profile-expiry-what-to-do";
import expressEntryOinpChanges2026 from "./express-entry-oinp-changes-2026";
import ontarioPnp2026OinpUpdates from "./ontario-pnp-2026-oinp-updates";
import albertaAdvantageImmigrationProgram2026 from "./alberta-advantage-immigration-program-2026";
import bcPnp2026StreamsPriorities from "./bc-pnp-2026-streams-priorities";
import manitobaPnp2026SkilledWorkerGuide from "./manitoba-pnp-2026-skilled-worker-guide";
import atlanticImmigrationProgramEmployerChecklist from "./atlantic-immigration-program-employer-checklist";
import francophoneCommunityImmigrationPilotCanada from "./francophone-community-immigration-pilot-canada";
import lmiaWageThresholds2026 from "./lmia-wage-thresholds-2026";
import ruralLmiaTemporaryMeasures2026 from "./rural-lmia-temporary-measures-2026";
import spouseOpenWorkPermit2026 from "./spouse-open-work-permit-2026";
import maintainedStatusWorkPermitExtensionCanada from "./maintained-status-work-permit-extension-canada";
import restoreStatusCanadaWorkerStudent from "./restore-status-canada-worker-student";
import studyPermitPalTalExemption2026 from "./study-permit-pal-tal-exemption-2026";
import pgwpFieldOfStudy2026 from "./pgwp-field-of-study-2026";
import changeDliStudyPermitCanada from "./change-dli-study-permit-canada";
import visitorRecordVsTrvCanada from "./visitor-record-vs-trv-canada";
import canadaImmigrationScamsAuthorizedRepresentative from "./canada-immigration-scams-authorized-representative";
import canadaImmigrationConsultingFirms from "./canada-immigration-consulting-firms";
import temporaryResidentPermitCanada from "./temporary-resident-permit-canada";
import topImmigrationConsultantsCanada from "./top-immigration-consultants-canada";
import proceduralFairnessLetterHowToRespond from "./procedural-fairness-letter-how-to-respond";
import choosingRightImmigrationConsultantMississauga from "./choosing-right-immigration-consultant-mississauga";
import northwestTerritoriesPnp350NominationsNovember2026 from "./northwest-territories-pnp-350-nominations-november-2026";
import canadaTemporaryForeignWorkerReformsNovember2026 from "./canada-temporary-foreign-worker-reforms-november-2026";
import irccSeptember2026ApplicationInventoryGuide from "./ircc-september-2026-application-inventory-guide";
import oecdCanadaPermanentMigration2025WhatItMeans from "./oecd-canada-permanent-migration-2025-what-it-means";
import bramptonIrccRestorationFeesDecember2026 from "./brampton/brampton-ircc-restoration-fees-december-2026";
import iec2027SeasonPreparation from "./iec-2027-season-preparation";
import iec2027WorkingHolidayJobOfferDraws from "./iec-2027-working-holiday-job-offer-draws";
import manitobaEntrepreneurPathway2026Requirements from "./manitoba-entrepreneur-pathway-2026-requirements";
import albertaAaipRegulatedProfessionPointsDecember2026 from "./alberta-aaip-regulated-profession-points-december-2026";
import expressEntryResearchersCategoryNoc412002026 from "./express-entry-researchers-category-noc-41200-2026";
import francophoneImmigrationOutsideQuebecTargets20272029 from "./francophone-immigration-outside-quebec-targets-2027-2029";
import bcPnpNovember262026Invitations from "./bc-pnp-november-26-2026-invitations";
import albertaAaipNovember2026Update from "./alberta-aaip-november-2026-update";
import cbsaRabcTelephoneReportingDecember2026 from "./cbsa-rabc-telephone-reporting-december-2026";
import ontarioWorkforcePriorityDecember12026Brampton from "./brampton/ontario-workforce-priority-december-1-2026-brampton";
import canadaStudyPermitCap2027PalTalInstructions from "./canada-study-permit-cap-2027-pal-tal-instructions";
import bcPnpDrawDecember32026 from "./bc-pnp-draw-december-3-2026";
import manitobaMpnpDraw285December32026 from "./manitoba-mpnp-draw-285-december-3-2026";
import albertaAaipDrawDecember12026 from "./alberta-aaip-draw-december-1-2026";
import newBrunswickStrategicInitiativeResidencyDecember2026 from "./new-brunswick-strategic-initiative-residency-december-2026";
import newfoundlandImmigrationDrawDecember12026 from "./newfoundland-immigration-draw-december-1-2026";
import yukonNomineeProgram2027Intake from "./yukon-nominee-program-2027-intake";
import peiPnpAip15DayApplicationDeadline from "./pei-pnp-aip-15-day-application-deadline";
import trprOpenWorkPermitDeadline2026 from "./trpr-open-work-permit-deadline-2026";
import newfoundlandImmigrationDrawDecember72026 from "./newfoundland-immigration-draw-december-7-2026";
import bcPnpDrawDecember102026 from "./bc-pnp-draw-december-10-2026";
import canadaHolidayTravelEntryChecklist2026 from "./canada-holiday-travel-entry-checklist-2026";
import expressEntryCecInvitationReviewDecember2026 from "./express-entry-cec-invitation-review-december-2026";
import lmiaJobBankJobMatchDecember2026 from "./lmia-job-bank-job-match-december-2026";
import moveToCanadaFromUkNursesDoctorsTrades from "./move-to-canada-from-uk-nurses-doctors-trades";
import canadaPassportRanksSixth2026 from "./canada-passport-ranks-sixth-2026";
import howToApplyForExpressEntry2026 from "./how-to-apply-for-express-entry-2026";
import labourMarketIntegrationFactorCrs from "./labour-market-integration-factor-crs";
import howToIncreaseCrsScore from "./how-to-increase-crs-score";
import expressEntryProofOfFunds from "./express-entry-proof-of-funds";
import expressEntryCategoryBasedDraws from "./express-entry-category-based-draws";

/** Article bodies keyed by the slug used in `blog-research.js`. */
export const BLOG_ARTICLES = {
  ...bramptonArticles,
  "canada-immigration-representative-penalties-2026": canadaImmigrationRepresentativePenalties2026,
  "canadian-citizenship-by-descent-bill-c3": canadianCitizenshipByDescentBillC3,
  "super-visa-income-rule-2026": superVisaIncomeRule2026,
  "international-student-coop-permit-2026": internationalStudentCoopPermit2026,
  "settlement-services-economic-pr-2026": settlementServicesEconomicPr2026,
  "haiti-sudan-work-permit-renewal-2027": haitiSudanWorkPermitRenewal2027,
  "canada-pr-admissions-2025-report": canadaPrAdmissions2025Report,
  "canada-temporary-resident-arrivals-2025": canadaTemporaryResidentArrivals2025,
  "canada-ebola-immigration-measures-2027": canadaEbolaImmigrationMeasures2027,
  "humanitarian-compassionate-pr-2027-canada": humanitarianCompassionatePr2027Canada,
  "family-pr-transition-spaces-2027-canada": familyPrTransitionSpaces2027Canada,
  "express-entry-french-language-draw-november-2026": expressEntryFrenchLanguageDrawNovember2026,
  "protected-persons-pr-initiative-canada-2026": protectedPersonsPrInitiativeCanada2026,
  "northwest-territories-pnp-350-nominations-november-2026": northwestTerritoriesPnp350NominationsNovember2026,
  "canada-temporary-foreign-worker-reforms-november-2026": canadaTemporaryForeignWorkerReformsNovember2026,
  "ircc-september-2026-application-inventory-guide": irccSeptember2026ApplicationInventoryGuide,
  "oecd-canada-permanent-migration-2025-what-it-means": oecdCanadaPermanentMigration2025WhatItMeans,
  "brampton-ircc-restoration-fees-december-2026": bramptonIrccRestorationFeesDecember2026,
  "iec-2027-season-preparation": iec2027SeasonPreparation,
  "iec-2027-working-holiday-job-offer-draws": iec2027WorkingHolidayJobOfferDraws,
  "manitoba-entrepreneur-pathway-2026-requirements": manitobaEntrepreneurPathway2026Requirements,
  "alberta-aaip-regulated-profession-points-december-2026": albertaAaipRegulatedProfessionPointsDecember2026,
  "express-entry-researchers-category-noc-41200-2026": expressEntryResearchersCategoryNoc412002026,
  "francophone-immigration-outside-quebec-targets-2027-2029": francophoneImmigrationOutsideQuebecTargets20272029,
  "bc-pnp-november-26-2026-invitations": bcPnpNovember262026Invitations,
  "alberta-aaip-november-2026-update": albertaAaipNovember2026Update,
  "cbsa-rabc-telephone-reporting-december-2026": cbsaRabcTelephoneReportingDecember2026,
  "ontario-workforce-priority-december-1-2026-brampton": ontarioWorkforcePriorityDecember12026Brampton,
  "canada-study-permit-cap-2027-pal-tal-instructions": canadaStudyPermitCap2027PalTalInstructions,
  "bc-pnp-draw-december-3-2026": bcPnpDrawDecember32026,
  "manitoba-mpnp-draw-285-december-3-2026": manitobaMpnpDraw285December32026,
  "alberta-aaip-draw-december-1-2026": albertaAaipDrawDecember12026,
  "new-brunswick-strategic-initiative-residency-december-2026": newBrunswickStrategicInitiativeResidencyDecember2026,
  "newfoundland-immigration-draw-december-1-2026": newfoundlandImmigrationDrawDecember12026,
  "yukon-nominee-program-2027-intake": yukonNomineeProgram2027Intake,
  "pei-pnp-aip-15-day-application-deadline": peiPnpAip15DayApplicationDeadline,
  "trpr-open-work-permit-deadline-2026": trprOpenWorkPermitDeadline2026,
  "newfoundland-immigration-draw-december-7-2026": newfoundlandImmigrationDrawDecember72026,
  "bc-pnp-draw-december-10-2026": bcPnpDrawDecember102026,
  "canada-holiday-travel-entry-checklist-2026": canadaHolidayTravelEntryChecklist2026,
  "express-entry-cec-invitation-review-december-2026": expressEntryCecInvitationReviewDecember2026,
  "lmia-job-bank-job-match-december-2026": lmiaJobBankJobMatchDecember2026,
  "canada-immigration-levels-plan-2027-2029": canadaImmigrationLevelsPlan2027To2029,
  "canada-asylum-process-changes-november-2026": canadaAsylumProcessChangesNovember2026,
  "canada-pr-transition-measures-2027-in-canada-workers": canadaPrTransitionMeasures2027InCanadaWorkers,
  "canada-immigration-levels-plan-2026": canadaImmigrationLevelsPlan2026,
  "canada-immigration-news-monthly-ircc-update": canadaImmigrationNewsMonthlyIrccUpdate,
  "canada-pr-pathways-2026": canadaPrPathways2026,
  "new-pr-pathways-canada-2026": newPrPathwaysCanada2026,
  "provincial-nominee-program-canada-2026": provincialNomineeProgramCanada2026,
  "rural-community-immigration-pilot-canada": ruralCommunityImmigrationPilotCanada,
  "atlantic-immigration-program-guide": atlanticImmigrationProgramGuide,
  "canada-work-permit-types-2026": canadaWorkPermitTypes2026,
  "work-permit-job-loss-canada": workPermitJobLossCanada,
  "lmia-canada-explained": lmiaCanadaExplained,
  "pgwp-canada-2026": pgwpCanada2026,
  "canada-study-permit-2026": canadaStudyPermit2026,
  "canada-visitor-visa-documents-refusal": canadaVisitorVisaDocumentsRefusal,
  "canada-super-visa-2026": canadaSuperVisa2026,
  "spousal-sponsorship-canada-2026": spousalSponsorshipCanada2026,
  "parents-grandparents-program-canada": parentsGrandparentsProgramCanada,
  "canada-immigration-processing-times": canadaImmigrationProcessingTimes,
  "canada-citizenship-requirements": canadaCitizenshipRequirements,
  "pr-card-renewal-canada": prCardRenewalCanada,
  "what-delays-canada-immigration-application": whatDelaysCanadaImmigrationApplication,
  "express-entry-french-language-category-2026": expressEntryFrenchLanguageCategory2026,
  "canadian-experience-class-2026-requirements": canadianExperienceClass2026Requirements,
  "express-entry-profile-expiry-what-to-do": expressEntryProfileExpiryWhatToDo,
  "express-entry-oinp-changes-2026": expressEntryOinpChanges2026,
  "ontario-pnp-2026-oinp-updates": ontarioPnp2026OinpUpdates,
  "alberta-advantage-immigration-program-2026": albertaAdvantageImmigrationProgram2026,
  "bc-pnp-2026-streams-priorities": bcPnp2026StreamsPriorities,
  "manitoba-pnp-2026-skilled-worker-guide": manitobaPnp2026SkilledWorkerGuide,
  "atlantic-immigration-program-employer-checklist": atlanticImmigrationProgramEmployerChecklist,
  "francophone-community-immigration-pilot-canada": francophoneCommunityImmigrationPilotCanada,
  "lmia-wage-thresholds-2026": lmiaWageThresholds2026,
  "rural-lmia-temporary-measures-2026": ruralLmiaTemporaryMeasures2026,
  "spouse-open-work-permit-2026": spouseOpenWorkPermit2026,
  "maintained-status-work-permit-extension-canada": maintainedStatusWorkPermitExtensionCanada,
  "restore-status-canada-worker-student": restoreStatusCanadaWorkerStudent,
  "study-permit-pal-tal-exemption-2026": studyPermitPalTalExemption2026,
  "pgwp-field-of-study-2026": pgwpFieldOfStudy2026,
  "change-dli-study-permit-canada": changeDliStudyPermitCanada,
  "visitor-record-vs-trv-canada": visitorRecordVsTrvCanada,
  "canada-immigration-scams-authorized-representative": canadaImmigrationScamsAuthorizedRepresentative,
  "canada-immigration-consulting-firms": canadaImmigrationConsultingFirms,
  "temporary-resident-permit-canada": temporaryResidentPermitCanada,
  "top-immigration-consultants-canada": topImmigrationConsultantsCanada,
  "procedural-fairness-letter-how-to-respond": proceduralFairnessLetterHowToRespond,
  "choosing-right-immigration-consultant-mississauga": choosingRightImmigrationConsultantMississauga,
  "move-to-canada-from-uk-nurses-doctors-trades": moveToCanadaFromUkNursesDoctorsTrades,
  "canada-passport-ranks-sixth-2026": canadaPassportRanksSixth2026,
  "how-to-apply-for-express-entry-2026": howToApplyForExpressEntry2026,
  "labour-market-integration-factor-crs": labourMarketIntegrationFactorCrs,
  "how-to-increase-crs-score": howToIncreaseCrsScore,
  "express-entry-proof-of-funds": expressEntryProofOfFunds,
  "express-entry-category-based-draws": expressEntryCategoryBasedDraws,
};

/** The body for a slug, or null when a post has not been expanded yet. */
export function getBlogArticle(slug) {
  return BLOG_ARTICLES[slug] || null;
}

/**
 * Word count of everything a reader actually sees in the article body.
 *
 * Used by the content-depth audit so "the posts are thin" is a number rather
 * than an opinion, and by the article schema for `wordCount` / `timeRequired`.
 * Deliberately counts the same fields the article route renders, so the audit
 * cannot drift from the page.
 */
export function countArticleWords(article) {
  if (!article) return 0;
  const parts = [article.quickAnswer, ...(article.keyTakeaways || [])];
  for (const section of article.sections || []) {
    parts.push(section.heading);
    parts.push(...(section.body || []));
    for (const subsection of section.subsections || []) {
      parts.push(subsection.heading, ...(subsection.body || []));
    }
    parts.push(...(section.afterListBody || []));
    if (section.image) parts.push(section.image.alt || "");
    if (section.list) {
      parts.push(section.list.title || "");
      parts.push(...(section.list.items || []));
    }
    if (section.table) {
      parts.push(section.table.caption || "");
      parts.push(...(section.table.columns || []));
      parts.push(...(section.table.rows || []).flat());
    }
    if (section.callout) parts.push(section.callout.label, section.callout.text);
  }
  for (const entry of article.glossary || []) parts.push(entry.term, entry.definition);
  for (const faq of article.faqs || []) parts.push(faq.question, faq.answer);
  for (const link of article.related || []) parts.push(link.label, link.note || "");
  return parts
    .filter(Boolean)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
