# Commonwealth Migration Group: UK page content and developer brief

**Prepared:** 14 December 2026
**Page:** `https://commonwealthmigration.ca/canada-immigration-from-uk`
**Purpose:** Working reference for revising the UK-to-Canada immigration page in the existing project.

This brief separates the client’s instructions from the recommendations supported by the current codebase and official sources. It is the content and implementation reference for the page update that follows. It does not authorize a production deployment.

## 1. Goal and scope

Create a useful, trustworthy page for people in the United Kingdom researching Canadian immigration. Help readers compare permanent-residence and temporary pathways, understand which UK documents may matter, verify changeable requirements with official sources, and choose a sensible next step with Commonwealth Migration Group.

The page should serve relevant UK search intent such as **move to Canada from the UK**, **Canada immigration from the UK**, **Canada PR from the UK**, **Express Entry from the UK**, **Canada working holiday for UK citizens**, and **Canadian immigration consultant in the UK**. These are target topics, not a promise of rankings or search volume.

**In scope:** page copy, page-specific metadata, useful internal links, visible authorship/update information, section navigation and correction of page-template content that conflicts with this brief.

**Out of scope:** changing the URL, publishing to production, changing unrelated site pages, inventing a testimonial, creating a new author profile, or promising a ranking position.

## 2. Evidence reviewed

| Evidence | What it establishes | Limitation |
| --- | --- | --- |
| Client’s `CMG_UK_Page_Developer_Brief.pdf` dated 11 December 2026 | Requested page sections, keyword placement, design reference, schema proposal, placeholders and launch checks | The separately named `CMG_UK_Page_Content.html` is not present in the supplied Downloads folder or project. The PDF’s design screenshots contain placeholders and dynamic figures; they are not approved finished copy. |
| Project source at `src/data/uk-pages.js` | The existing UK route already has a substantial authored page, 10 FAQ answers, official links, a route table and UK-specific guidance | Some details need revision and parts are augmented by shared template content. |
| Page and rendering code | The route uses a shared service template, managed metadata/schema and a generated 1200×630 social preview | The template can add generic copy, table introductions and visual sections. A page-level authored mode and limited template adjustments are needed for this page. |
| Public page fetch | The page is available at the requested URL | The page snapshot returned by the web crawler is about two months old. It is not proof of what is currently deployed. Production robots.txt and sitemap.xml could not be inspected through the available web fetch. |
| Official IRCC pages | Current language-test, IEC, proof-of-funds, travel, police-certificate, fee and processing rules | Government instructions can change. This page must direct users to the live instructions for amounts, eligibility, fees, intakes and timelines. |

No Google Search Console, analytics, rank-tracking or keyword-volume data was used. Therefore this brief makes no claim about current UK impressions, rankings, conversions, search volume or competitor difficulty.

## 3. What to follow from the client brief

| Client instruction | Decision | How the page should handle it |
| --- | --- | --- |
| Keep `/canada-immigration-from-uk` | **Follow** | Preserve the existing route and self-referencing canonical. Do not redirect or create a duplicate UK URL. |
| Make the page useful for UK audiences and use UK wording | **Follow** | Write for UK residents and citizens researching Canadian options. Explain that nationality/passport and residence are different facts; eligibility depends on the route. |
| Put a direct answer near the top and answer questions directly | **Follow** | Use a concise Quick answer under the H1/byline and a short answer immediately after each question-led H2. |
| Use visible author and update information | **Follow with an existing profile** | Show Pankaj Khanna, RCIC R711256, and link his name to the existing CICC register profile. Do not invent a separate author page or a publication date that is not recorded. |
| Include route comparison, UK documents, costs, timing, FAQs and assessment CTA | **Follow** | Keep these topics, but use sourced, qualified language and avoid stale tables of fees, scores or draw results. |
| Use section navigation and real tables | **Follow** | Make the navigation links point to real section IDs. Keep tables as HTML and within the site’s existing horizontally scrollable table component. |
| Link to a CRS calculator | **Follow; use the live menu route** | The current menu and calculator catalog use `/tools/express-entry-crs-calculator`. The page currently points to `/tools/crs-calculator-canada`; use the menu destination for consistency. The project also has older calculator aliases, so do not substitute an unverified URL. |
| Add FAQ and Article JSON-LD exactly as supplied | **Do not paste the supplied JSON-LD** | The app already generates WebPage, BreadcrumbList, Service and FAQPage schema from the page record. The client JSON-LD contains placeholders and an unverified original publication date. Keep schema in the managed layer; do not create duplicate FAQ or breadcrumb nodes. FAQ display or enhanced search results are not guaranteed. |
| Use `og:type=article` and a new branded 1200×630 image | **Use the existing metadata system** | The project already generates a route-specific 1200×630 branded share image. Keep the normal page metadata behavior unless a real editorial image and a true article record are added later. |
| Add exact GBP conversions, current fees and a company total estimate | **Do not publish placeholders or guessed totals** | Show the cost categories and link to IRCC’s live fees page. Do not convert CAD to GBP without an approved exchange-rate source/date. Do not publish a “typical total” without a verified company estimate and scope. |
| Add a UK-client testimonial | **Only with proof and written consent** | No placeholder quote or fabricated client result. Add only a real, consented quote that the business has approved for publication. |
| Add recent Express Entry draw figures and refresh them monthly | **Do not add a static draw table** | Link to the existing draw tracker and official IRCC rounds. A dated result becomes stale quickly and does not forecast the next invitation. |
| Rank in the UK for “all Canada immigration searches” | **Reframe** | A single page cannot credibly guarantee visibility for every immigration query. Focus on the UK-to-Canada topic cluster and use evidence from Search Console/rank tracking to prioritize future work. |
| Request indexing and check the live page after publication | **Keep as launch work** | After the user’s deployment process, verify rendered metadata, canonical, section links, tables, FAQ text/schema, sitemap `lastmod`, robots access and mobile behavior. Request indexing once after a material update; do not promise indexing or rankings. |

## 4. Content decisions and factual guardrails

1. **Preserve the route and good existing material.** The page is not a blank slate. Retain its useful UK-specific treatment of Express Entry, work/study options, language tests, credential assessments, police checks, funds and regulator verification, while replacing outdated or overconfident wording.
2. **Turn off automatic copy additions on this page.** The current service template can append keyword-expansion and generic SEO sections. Those additions can repeat points and add Brampton-local content to a UK page. The authored page should stand on its own.
3. **Do not claim that every UK applicant has the same requirements.** A British citizen, a British passport holder, a UK resident with another nationality, and a person applying from another country can face different travel, IEC and application instructions.
4. **Express Entry has separate eligibility and ranking steps.** Explain that applicants must qualify for a participating program before CRS ranking and an invitation matter. Past scores and draw counts are historical context, not a forecast. Do not state a maximum CRS score unless it has just been confirmed against the current IRCC calculator and rules.
5. **List all relevant approved language tests.** IRCC accepts CELPIP-General, IELTS General Training and PTE Core for English, and TEF Canada/TCF Canada for French. UK citizenship or first language does not replace a required test. Language results generally need to be under two years old at the applicable Express Entry stages; link the live rules.
6. **Explain ECA only where it applies.** An Educational Credential Assessment is required for certain program eligibility or education points, not automatically for every UK applicant or every Canadian profession. It is not a Canadian professional licence.
7. **Keep UK police guidance tied to the current IRCC country page.** Do not prescribe a different certificate for Scotland or Northern Ireland unless the current IRCC instruction explicitly requires it. Link the live IRCC UK page and its named issuing service(s).
8. **Treat costs as changeable.** Government fees, biometrics, IEC charges, test fees, ECA, police certificates, medical exams, translations, relocation costs and professional fees are separate. Link to IRCC’s fee table and current program instructions instead of publishing an unsourced GBP total.
9. **Explain settlement funds with the correct qualification.** Amounts depend on family size and the route. Some applicants are exempt from proof of funds, including Canadian Experience Class applicants and certain applicants with both a valid job offer and authorization to work in Canada. A job offer by itself is not the exemption. Link to the current proof-of-funds page.
10. **Separate the invitation wait from application processing.** IRCC’s “six months or less” statement refers to many complete Express Entry PR applications after submission, not the time from a first test to landing. The user’s route, invitation wait, completeness and checks affect the total.
11. **Qualify temporary routes.** A job offer is not a work permit. Study permit attestation requirements and exemptions vary. IEC rules, category availability, age limits, participation duration and invitations depend on the applicant’s citizenship and current season. Do not say a study or work permit guarantees permanent residence.
12. **Do not promise outcomes.** No guaranteed eligibility, invitation, processing date, visa, PR approval, “fastest” route or ranking claim. The client’s goal is visibility, not an outcome the website can promise.

## 5. Page blueprint

### Page metadata

- **URL/canonical:** `https://commonwealthmigration.ca/canada-immigration-from-uk`
- **SEO title:** `Move to Canada from the UK: Canadian Immigration Routes`
- **Meta description:** `Moving to Canada from the UK? Compare PR routes, Express Entry, IEC, work and study permits, UK documents, costs and timelines. Get a free RCIC assessment.`
- **H1:** `Move to Canada from the UK: Visas, PR Routes and Requirements`
- **Visible byline:** `By Pankaj Khanna, RCIC (R711256) · Updated 14 December 2026`, with the name linked to the existing CICC profile.
- **Quick answer:** Begin with the exact phrase “Move to Canada from the UK” and distinguish permanent residence from temporary work, study, IEC and family routes. State that the right route depends on personal facts, not a UK address alone.
- **Language/entity:** `en-GB` on the UK page; name IRCC and Commonwealth Migration Group clearly; retain the current UK/Canada service area.
- **Share image:** use the app’s generated route-specific 1200×630 branded preview; no placeholder asset.

### Sections and required IDs

| ID | H2 | Content requirement |
| --- | --- | --- |
| `routes` | Which Canadian immigration route may fit your situation? | First explain the difference between permanent residence and temporary entry; compare Express Entry, PNP, IEC, work, study and family routes in an HTML table. |
| `express-entry` | Can UK citizens apply for Canada PR through Express Entry? | Explain program eligibility vs CRS rank, valid language testing, education assessment where required, occupation evidence and no guaranteed invitation. Link to the Express Entry guide, official rounds, CRS calculator and IRCC. |
| `pnp` | Which provinces nominate UK applicants? | Explain province/stream-specific criteria and the separate Quebec process. Avoid saying a province selects someone because they are British. |
| `iec` | Can UK citizens get a working holiday visa for Canada? | Explain that IEC eligibility is citizenship/category-specific, invitations and pool status change, and temporary work is not PR. Link the live UK eligibility and rounds pages. |
| `work` | How do I get a work permit for Canada from the UK? | Distinguish employer-specific and open permits and explain that the employer’s LMIA/exemption path and the worker’s permit are separate. |
| `study` | Can I study in Canada as a UK citizen? | Cover designated schools, study-permit requirements, changing attestation rules and the fact that PGWP/PR eligibility is not automatic. |
| `documents` | What documents do UK applicants need? | Provide a practical, route-dependent checklist. Include approved tests (including PTE Core), ECA where needed, IRCC’s UK police guidance, designated panel physician, funds and consistent work evidence. |
| `costs` | How much does it cost to move to Canada from the UK? | Explain cost categories; link to current IRCC fees and proof-of-funds instructions. No unverified CAD/GBP conversion or company total. |
| `timeline` | How long does it take to move to Canada from the UK? | Separate preparation, invitation and complete-application processing. Explain that estimates change and are not guarantees. |
| `common-mistakes` | Common mistakes UK applicants make | Short, practical list: assuming English removes the test, confusing residence with citizenship, using the wrong route, relying on stale cutoffs/fees, unsupported funds, inaccurate job-duty mapping, expired evidence and unregulated advice. |
| `licensed-rcic` | Why work with a licensed RCIC from the UK? | Describe the real remote service, link to About and the CICC profile, advise checking the written scope/fees, and state that no representative can guarantee an outcome. |
| `faqs` | Frequently asked questions | Keep answers visible in the page and generated FAQ schema aligned to the same authored answers. Cover eTA, job offer, age/IEC, ECA, language test, police certificate, family, funds/costs, timeline and remote representation. |
| `assessment` | Closing assessment CTA | Use the existing assessment/consultation destinations with clear, factual copy. No “fastest route” claim unless substantiated. |

Every question-led section starts with a concise direct answer. Follow it with supporting explanation, a useful list/table and the relevant official/internal link. Avoid repeating the same answer under multiple headings.

## 6. SEO, AEO and GEO content rules

- Use the primary phrase naturally in the title, H1, first sentence of the Quick answer and page introduction. Use close variants only where they read naturally.
- Use UK terms such as “working holiday”, “permanent residence/PR”, “police certificate” and “UK applicant”; explain Canadian acronyms on first use.
- Use question headings when they match a real query. Give a plain answer first, then explain exceptions and next steps.
- Keep route and cost tables as semantic HTML. Do not turn copy or tables into images. On small screens, keep overflow inside the table container.
- Cite authoritative Government of Canada/IRCC sources next to changeable immigration facts. Use Commonwealth Migration Group and Pankaj Khanna consistently as the service/entity, with a visible regulator profile link.
- Keep useful internal links descriptive. Do not use “click here”. Link only to verified current routes.
- FAQ schema should be sourced from the visible FAQ content maintained in the page data. It can help machines understand the page but does not guarantee FAQ rich results.
- Do not add `llms.txt` or claim a special schema/ranking shortcut is required for AI search. Useful, indexable, sourced content is the priority.
- Do not optimize for a density target or stuff UK/Canada phrases into every heading, link or image alt.

## 7. Existing project implementation map

- Page record: `src/data/uk-pages.js`.
- Shared page mapping and metadata: `src/lib/cmgPages.js` and `src/lib/seo.js`.
- Page rendering: `src/components/home/ReferenceServicePage.js`, `src/components/templates/ContentPage.js` and `src/components/templates/MarkdownBlocks.jsx`.
- The UK path is already linked from `src/data/cmg-menu.json`.
- The current page intentionally leaves `jsonLd: []` because the app emits managed WebPage, BreadcrumbList, Service and FAQPage markup. Keep this managed approach; do not paste the client’s placeholder graph into the page data.
- The normal metadata builder already supplies the canonical and generated social image. Set page title/description and maintain accurate `lastModified` instead of duplicating head tags.
- The authored-only content mode is available to prevent injected keyword expansions. A page-specific flag should suppress generic table intros if the authored copy already answers the table question.
- Page headings need explicit IDs for the “On this page” links. The IDs and nav labels must match exactly.
- Use `/tools/express-entry-crs-calculator` for the page’s CRS link because it is the current navigation/catalog target; keep other existing routes only where verified.

## 8. Launch and review checklist

After the local source update and after production deployment by the site owner/team:

1. Confirm the existing URL returns the intended page and self-canonical.
2. Check that rendered HTML contains one H1, the visible byline, Quick answer, and all section IDs/working jump links.
3. Confirm route/document tables are HTML, mobile-safe and not preceded by duplicate generic introductions.
4. Compare each visible FAQ with the FAQPage data generated by the application. Do not expect a rich result.
5. Check title, meta description, Open Graph/Twitter preview, image URL, language and `lastModified` in rendered source.
6. Confirm the page appears in the production XML sitemap with a real modification date. Check `robots.txt` and crawler access intentionally; do not change crawler policy without a business decision.
7. Use the live IRCC pages to recheck every fee, IEC detail, settlement-fund exception, test and UK police instruction immediately before publishing.
8. Review the mobile layout and field performance (for example, PageSpeed Insights/Core Web Vitals); this brief contains no measured performance score.
9. In Search Console, inspect the URL and request indexing once after the material update. Monitor impressions, clicks and queries in the UK before expanding the keyword scope.
10. Consider adding inbound contextual links from relevant Express Entry, IEC and blog pages as a separate, measured follow-up. The menu link already exists.

## 9. Reusable authoring/developer prompt

> Update the existing Commonwealth Migration Group page at `/canada-immigration-from-uk` using this brief as the source of truth. Work in the current project’s page-data and shared-component architecture; preserve the URL and current managed metadata/schema system. First read the page record and relevant rendering code. Reuse accurate, useful UK-specific material, but rewrite dated, generic, duplicated or unsupported claims. Do not use the missing `CMG_UK_Page_Content.html` as if it were available.
>
> Write for UK residents and citizens comparing Canadian permanent residence and temporary pathways. Distinguish UK citizenship/passport from UK residence. Use the exact metadata, H1, byline, Quick answer, H2 outline and section IDs in this brief. Put a direct answer first under each H2, then give concise support, a semantic table/list where useful and a link to the current official source. Target natural language and decision usefulness, not a word-count or keyword-density quota.
>
> Verify legal/immigration facts against current official IRCC/Canada.ca instructions. Add PTE Core to accepted Express Entry English tests. Do not hardcode stale GBP conversions, dynamic Express Entry cutoffs, “typical” fees, invitation forecasts, unsupported regional police rules, a 9–15 month promise, a company-specific total or an unconsented testimonial. Do not imply that a job offer alone grants a work permit or waives proof of funds, or that a study/work/IEC route guarantees PR. Never guarantee rankings, invitations or approvals.
>
> Keep FAQs visible and derive FAQ schema from the same authored content. Do not paste raw Article/FAQ/Breadcrumb JSON-LD over the application’s managed structured data. Remove duplicate template expansions and the generic Diagnose/Build/Protect section from this UK page; avoid repeating table introductions. Reuse the current brand, responsive table behavior, real author/RCIC profile and existing assessment CTA. Use the live menu’s `/tools/express-entry-crs-calculator` route. Preserve useful internal links to Express Entry, PNP, IEC, assessment and consultation pages.
>
> Before handoff, inspect the diff for factual overclaims, missing links, duplicate H1/FAQ content and stale dates. Do not deploy or request indexing as part of the source edit. Report changed files and any launch checks that still depend on production access.

## 10. Official references checked on 14 December 2026

- [IRCC: Express Entry language tests](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html)
- [IRCC: Express Entry proof of funds](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html)
- [IRCC: UK IEC eligibility](https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec/eligibility.html?selection=gb-wh)
- [IRCC: IEC rounds of invitations](https://ircc.canada.ca/english/work/iec/selections.asp)
- [IRCC: Check whether you need a visa or eTA](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/check-visa-eta.html)
- [IRCC: eTA application and fee](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html)
- [IRCC: UK police certificate instructions](https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how/united-kingdom.html)
- [IRCC: Express Entry CRS criteria](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html)
- [IRCC: Current application processing times](https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html)
- [IRCC: Express Entry PR application status and processing standard](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/apply-permanent-residence/check-your-status.html)
- [IRCC: Current fees](https://ircc.canada.ca/English/information/fees/fees.asp)
- [Government of Canada: Choose an authorized immigration representative](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative/choose.html)
- [CICC Public Register: Pankaj Khanna, RCIC R711256](https://register.college-ic.ca/Public-Register-EN/Licensee/Profile.aspx?ID=14725)
