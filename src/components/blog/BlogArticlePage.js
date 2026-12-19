import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  Lightbulb,
  ListChecks,
  ShieldCheck,
} from "lucide-react";
import { site } from "@/config/site";
import coverStyles from "./BlogArticlePage.module.css";
import BlogHero, { TemplateLink } from "./BlogHero";
import BlogCard from "./BlogCard";
import TemplateMotion from "@/components/home/TemplateMotion";
import FaqSection from "@/components/sections/FaqSection";
import { getBlogCategory, getBlogGroups, getResearchBlogImage, researchCategorySlug } from "@/lib/blog";
import { getImageObjectPosition } from "@/lib/imagePresentation";
import { countArticleWords } from "@/data/blog-articles";

const ARTICLE_PRESENTATION = {
  "canada-immigration-levels-plan-2027-2029": {
    showPortrait: false,
    relatedPaths: [
      "/blog/canada-pr-transition-measures-2027-in-canada-workers",
      "/blog/canada-pr-admissions-2025-report",
      "/blog/canada-temporary-resident-arrivals-2025",
    ],
  },
  "how-to-choose-immigration-consultant-brampton": {
    relatedPaths: [
      "/blog/canada-immigration-consulting-firms",
      "/blog/canada-immigration-scams-authorized-representative",
      "/blog/choosing-right-immigration-consultant-mississauga",
    ],
  },
  "how-to-apply-for-express-entry-2026": {
    useSitewideHeroBackground: true,
    relatedPaths: [
      "/blog/how-to-increase-crs-score",
      "/blog/express-entry-proof-of-funds",
      "/blog/express-entry-category-based-draws",
    ],
  },
  "labour-market-integration-factor-crs": {
    useSitewideHeroBackground: true,
    relatedPaths: [
      "/blog/how-to-increase-crs-score",
      "/blog/express-entry-category-based-draws",
      "/blog/how-to-apply-for-express-entry-2026",
    ],
  },
  "how-to-increase-crs-score": {
    useSitewideHeroBackground: true,
    relatedPaths: [
      "/blog/labour-market-integration-factor-crs",
      "/blog/express-entry-category-based-draws",
      "/blog/how-to-apply-for-express-entry-2026",
    ],
  },
  "express-entry-proof-of-funds": {
    useSitewideHeroBackground: true,
    relatedPaths: [
      "/blog/how-to-apply-for-express-entry-2026",
      "/blog/how-to-increase-crs-score",
      "/blog/express-entry-category-based-draws",
    ],
  },
  "express-entry-category-based-draws": {
    useSitewideHeroBackground: true,
    relatedPaths: [
      "/blog/how-to-increase-crs-score",
      "/blog/labour-market-integration-factor-crs",
      "/blog/how-to-apply-for-express-entry-2026",
    ],
  },
  "canada-passport-ranks-sixth-2026": {
    useSitewideHeroBackground: true,
    relatedPaths: [
      "/blog/how-to-apply-for-express-entry-2026",
      "/blog/canadian-citizenship-requirements",
      "/blog/canadian-citizenship-by-descent-bill-c3",
    ],
  },
};

/**
 * Themed article shell for the research guides under `/blog/<slug>`.
 *
 * The route renders inside `.cmg-template-home`, which defines the theme tokens
 * *and* switches the header onto the template skin (`body:has(.cmg-template-home)`
 * in globals.css). The hero, cards and CTA below are the same recipe as `/blog`
 * and `/canada-immigration-news`.
 *
 * Two deliberate choices in the shell:
 *
 * 1. `overflow-x-clip`, not `overflow-hidden`. The sticky table of contents on
 *    the right needs `position: sticky` to work, and any ancestor with
 *    `overflow: hidden` becomes a scroll container that never scrolls — which
 *    silently turns the TOC into a static block. `overflow: clip` clips on one
 *    axis without creating a scroll container, so the decorative hero glow is
 *    still contained and the TOC still sticks.
 *
 * 2. `article` may be null. Posts are expanded one file at a time in
 *    `src/data/blog-articles/`, so the component has to stay correct for a post
 *    that has no body yet — it falls back to the per-category reading guidance
 *    rather than rendering an empty article.
 */

/**
 * Fallback reading guidance for a post that has no expanded body yet.
 *
 * Keyed on the tab slug. This is the copy the article route used before the
 * long-form bodies existed; it stays as the graceful default so adding a post to
 * `blog-research.js` without a matching article file still produces a usable
 * page instead of a blank one.
 */
const CATEGORY_GUIDANCE = {
  "canada-immigration-2027": {
    verify: "Treat the levels plan as a national planning document. Confirm the current rules for the specific federal, provincial or family program you may qualify for.",
    prepare: "Keep status dates, language results, education assessments and work-history evidence current while you compare pathways.",
    ask: "Ask which announced target or program applies to your situation, what criteria are still unconfirmed, and what evidence you can prepare now.",
  },
  "choosing-a-consultant": {
    verify: "Verify the individual representative on the appropriate regulator’s public register and confirm the licence covers the service you need.",
    prepare: "Bring your status documents, application history and deadlines, then ask for written scope, fees and communication terms before signing.",
    ask: "Ask who will handle the file, what risks they see, what is included in the fee, and how you will review the application before submission.",
  },
  "express-entry": {
    verify: "Confirm your profile facts against the current federal criteria — the category-based selection list, the minimum entry requirements and the points you can actually document. Categories and CRS factors move between rounds, so the official IRCC page is the version that counts.",
    prepare: "Line up language test results, an educational credential assessment, reference letters that state your duties and hours, and proof of funds. Names, dates and job titles need to agree across every document before a profile is submitted.",
    ask: "Ask which program you would be invited under, how your NOC and TEER code is being read, what a realistic CRS range looks like for your occupation, and whether a provincial nomination or a French-language result would change the picture.",
  },
  "work-permits": {
    verify: "Start with whether the permit is open or employer-specific, because that decides who has to act first. Then confirm the current eligibility rules, the labour market basis for the role, and any conditions attached to the permit.",
    prepare: "Employer-specific permits turn on a compliant job offer and a positive labour market decision; open permits turn on the relationship, status or program that creates the exemption. Keep the offer, contract, licence or registration evidence and identity documents together.",
    ask: "Ask how long the permit can run, whether a spouse or children can be included, what happens if the job or employer changes, and how the permit connects to a permanent residence route.",
  },
  "study-permits": {
    verify: "Confirm the designated learning institution, the length of the program and whether the qualification still supports a post-graduation work permit. Study permit rules, including the financial requirements, have changed repeatedly.",
    prepare: "Build the file around the purpose of study: the letter of acceptance, tuition payment, proof of funds and a credible explanation of why this program, at this school, now. Inconsistent dates or unexplained funds are the most common reasons a file stalls.",
    ask: "Ask how much money has to be shown and for how long, whether the program qualifies for a post-graduation work permit, and how a spouse or dependent would be treated.",
  },
  "family-sponsorship": {
    verify: "Identify the exact stream first — spousal, partner, dependent child, or parents and grandparents — because eligibility, income requirements and processing differ. Check that the sponsor is eligible at all before building the relationship evidence.",
    prepare: "Relationship evidence is the file. Gather the timeline of the relationship, communication, shared finances, photographs and third-party statements that show the relationship as genuine and continuing.",
    ask: "Ask what the sponsorship undertaking commits you to, how inland and outland differ for travel and work, and what happens if the relationship evidence is thin.",
  },
  "provincial-nominee-programs": {
    verify: "Each province runs its own streams, intake windows and criteria, so start with the province and the stream rather than with a points total. Confirm whether the stream needs a job offer, a connection to the province, or an expression of interest.",
    prepare: "Prepare the province-specific evidence: work experience in the named occupation, the employer's job offer where required, settlement funds, and any language or education documents the stream lists.",
    ask: "Ask whether the nomination is enhanced or base, how it interacts with an Express Entry profile, and what the province expects from you after nomination.",
  },
  "employer-immigration": {
    verify: "Separate the employer's obligations from the worker's. Confirm whether a labour market impact assessment is required, what the prevailing wage and recruitment rules are, and whether a compliant exemption applies instead.",
    prepare: "Employers need recruitment records, wage and working-condition evidence, and corporate documentation. Workers need a job offer that matches their experience and the program's requirements.",
    ask: "Ask about compliance and inspection exposure, the timeline from offer to permit, and whether the role supports a permanent residence pathway.",
  },
  "visitor-visas": {
    verify: "Temporary residence decisions turn on purpose of travel, ties to your home country, funds and credibility. Check the current document requirements and any biometrics step before you apply.",
    prepare: "Write a short, consistent purpose of travel and support it with employment or study evidence, property or family ties, a funds history, and a travel plan that matches what you wrote.",
    ask: "Ask what would make the application more credible, how a previous refusal affects this one, and how long a stay is actually being requested.",
  },
  "immigration-guides": {
    verify: "Find the official source for the rule you are relying on and read it in full. Immigration policy, processing times and program criteria change without notice, and a summary written last month can already be out of date.",
    prepare: "Keep one folder with your status documents, dates, employment and education records, and any previous applications or refusals. Most delays trace back to an inconsistency between two documents rather than to a missing form.",
    ask: "Ask which rule applies to your situation today, what could cause a refusal, which deadline matters most, and what should be reviewed by a licensed representative before you submit.",
  },
};

const FALLBACK_SECTIONS = [
  { key: "verify", heading: "What to verify first", icon: BadgeCheck },
  { key: "prepare", heading: "How to prepare the file", icon: ListChecks },
  { key: "ask", heading: "Questions to ask before you file", icon: ShieldCheck },
];

function formatMonth(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-CA", { month: "long", year: "numeric" }).format(date);
}

function formatFullDate(value) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-CA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function sourceLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "official source";
  }
}

/** Small uppercase label used above every block heading in the article. */
function Eyebrow({ children, className = "" }) {
  return (
    <p className={`m-0 flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-[11px] !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:mt-[7px] before:h-0.5 before:w-[30px] before:flex-none before:bg-current before:content-[''] ${className}`}>
      {children}
    </p>
  );
}

const ARTICLE_LINK_CLASS = "!underline !decoration-[var(--primary)] !decoration-2 underline-offset-4 transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]";
const OFFICIAL_SOURCE_HOSTS = [
  "canada.ca",
  "gc.ca",
  "immigratenwt.ca",
  "oecd.org",
  "ontario.ca",
  "alberta.ca",
  "gov.bc.ca",
  "welcomebc.ca",
  "gov.mb.ca",
  "immigratemanitoba.com",
  "saskatchewan.ca",
  "novascotia.ca",
  "gnb.ca",
  "gov.nl.ca",
  "princeedwardisland.ca",
  "yukon.ca",
  "nwt.ca",
  "gov.nu.ca",
  "brampton.ca",
  "college-ic.ca",
  "lso.ca",
  "cno.org",
  "nnas.ca",
  "cfpc.ca",
  "cpso.on.ca",
  "touchstoneinstitute.ca",
  "skilledtradesontario.ca",
  "red-seal.ca",
  "statcan.gc.ca",
];
const LINK_LABEL_STOP_WORDS = new Set([
  "a", "about", "after", "and", "apply", "are", "be", "can", "canada", "check", "current", "do", "does", "for", "from", "government", "guide", "how", "information", "ircc", "is", "of", "official", "page", "program", "the", "to", "what", "when", "where", "which", "who", "why", "with", "you", "your",
]);

function escapePattern(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Add a small number of contextual outbound citations from the article's
 * existing sources. It only wraps phrases already present in the article and
 * links to trusted government or regulator domains.
 */
function isOfficialSourceUrl(value) {
  try {
    const host = new URL(value).hostname.toLowerCase();
    return OFFICIAL_SOURCE_HOSTS.some((domain) => host === domain || host.endsWith(`.${domain}`));
  } catch {
    return false;
  }
}

function sourceAnchorCandidates(source, post) {
  const candidates = [];
  const addPhrase = (value) => {
    const phrase = String(value || "").replace(/\s+/g, " ").trim().replace(/^[\s—–:|]+|[\s—–:|]+$/g, "");
    const words = phrase.match(/[\p{L}\p{N}’'-]+/gu) || [];
    if (words.length < 2 || words.length > 5 || words.every((word) => LINK_LABEL_STOP_WORDS.has(word.toLowerCase()))) return;
    if (!candidates.some((candidate) => candidate.toLowerCase() === phrase.toLowerCase())) candidates.push(phrase);
  };

  const label = String(source.label || "")
    .replace(/^(?:IRCC|ESDC|CICC|Government of Canada|Government of Ontario|Government of Alberta|Government of British Columbia|WelcomeBC)\s*[—–:-]?\s*/i, "")
    .trim();
  if (label) {
    addPhrase(label);
    for (const part of label.split(/[—–:|()]/)) addPhrase(part);
    for (const match of label.matchAll(/\(([^)]+)\)/g)) addPhrase(match[1]);
  }

  try {
    const pathParts = new URL(source.url).pathname.split("/").filter(Boolean);
    for (const part of pathParts.slice(-2).reverse()) {
      addPhrase(part.replace(/\.(?:html?|pdf)$/i, "").replace(/[-_]+/g, " "));
    }
  } catch {
    // The source URL is validated before this helper is called.
  }

  if (post?.source && source.url === post.source) {
    for (const keyword of String(post.keywords || "").split(";")) addPhrase(keyword);
    addPhrase(post.articleTitle || post.title);
  }

  const expanded = [];
  for (const phrase of candidates) {
    const words = phrase.match(/[\p{L}\p{N}’'-]+/gu) || [];
    for (let size = Math.min(5, words.length); size >= 2; size--) {
      for (let start = 0; start <= words.length - size; start++) {
        const part = words.slice(start, start + size).join(" ");
        if (part.length >= 7 && !expanded.some((candidate) => candidate.toLowerCase() === part.toLowerCase())) expanded.push(part);
      }
    }
  }
  return [...candidates, ...expanded].sort((a, b) => {
    const wordDifference = b.split(/\s+/).length - a.split(/\s+/).length;
    return wordDifference || b.length - a.length;
  });
}

function phraseAppears(text, phrase) {
  return String(text || "").toLowerCase().includes(String(phrase || "").toLowerCase());
}

function buildSourceLinkPlan(article, post) {
  const plan = { quickAnswer: {}, sections: {} };
  if (!article || Object.keys(article.inlineLinks || {}).length > 0) return plan;

  const paragraphs = [];
  if (article.quickAnswer) paragraphs.push({ type: "quickAnswer", key: "quickAnswer", text: article.quickAnswer });
  for (const section of article.sections || []) {
    (section.body || []).forEach((text, index) => paragraphs.push({ type: "section", key: `${section.id}:body:${index}`, sectionId: section.id, slot: "body", index, text }));
    (section.subsections || []).forEach((subsection, subsectionIndex) => {
      (subsection.body || []).forEach((text, index) => paragraphs.push({ type: "section", key: `${section.id}:subsection:${subsectionIndex}:${index}`, sectionId: section.id, slot: "subsections", subsectionIndex, index, text }));
    });
    (section.list?.items || []).forEach((text, index) => paragraphs.push({ type: "section", key: `${section.id}:list:${index}`, sectionId: section.id, slot: "listItems", index, text }));
    (section.afterListBody || []).forEach((text, index) => paragraphs.push({ type: "section", key: `${section.id}:after:${index}`, sectionId: section.id, slot: "afterListBody", index, text }));
  }

  const declaredSources = Array.isArray(article.sources) ? article.sources : [];
  const postSource = post?.source && isOfficialSourceUrl(post.source)
    ? declaredSources.find((source) => source.url === post.source) || { url: post.source, label: post.articleTitle || post.title }
    : null;
  const sourceList = [postSource, ...declaredSources]
    .filter((source) => source?.url && isOfficialSourceUrl(source.url))
    .filter((source, index, list) => list.findIndex((candidate) => candidate.url === source.url) === index);

  const usedUrls = new Set();
  const usedPhrases = new Set();
  const usedParagraphs = new Set();
  let added = 0;
  for (const source of sourceList) {
    if (added >= 2 || usedUrls.has(source.url)) continue;
    usedUrls.add(source.url);
    const phrase = sourceAnchorCandidates(source, post).find((candidate) =>
      !usedPhrases.has(candidate.toLowerCase()) && paragraphs.some((paragraph) => !usedParagraphs.has(paragraph.key) && phraseAppears(paragraph.text, candidate))
    );
    if (!phrase) continue;
    const target = paragraphs.find((paragraph) => !usedParagraphs.has(paragraph.key) && phraseAppears(paragraph.text, phrase));
    if (!target) continue;

    if (target.type === "quickAnswer") {
      plan.quickAnswer[phrase] = source.url;
    } else {
      const sectionPlan = plan.sections[target.sectionId] || (plan.sections[target.sectionId] = {});
      const slotPlan = sectionPlan[target.slot] || (sectionPlan[target.slot] = {});
      if (target.slot === "subsections") {
        const subsectionPlan = slotPlan[target.subsectionIndex] || (slotPlan[target.subsectionIndex] = {});
        subsectionPlan[target.index] = { ...(subsectionPlan[target.index] || {}), [phrase]: source.url };
      } else {
        slotPlan[target.index] = { ...(slotPlan[target.index] || {}), [phrase]: source.url };
      }
    }

    usedPhrases.add(phrase.toLowerCase());
    usedParagraphs.add(target.key);
    added++;
  }

  return plan;
}

function paragraphInlineLinks(baseLinks, plannedLinks) {
  if (!plannedLinks || Object.keys(plannedLinks).length === 0) return baseLinks || {};
  return { ...(baseLinks || {}), ...plannedLinks };
}

function ArticleParagraph({ text, citationLinks = {}, inlineLinks = {} }) {
  const inlineEntries = Object.entries(inlineLinks);
  const linkPatterns = [
    ...inlineEntries.map(([label]) => escapePattern(label)),
    ...Object.keys(citationLinks).map((domain) => `\\(${escapePattern(domain)}\\)`),
  ].sort((a, b) => b.length - a.length);
  if (linkPatterns.length === 0) return text;

  const matcher = new RegExp(`(${linkPatterns.join("|")})`, "gi");
  const parts = text.split(matcher);
  return (
    <>
      {parts.map((part, index) => {
        const citationDomain = part.startsWith("(") && part.endsWith(")")
          ? part.slice(1, -1).toLowerCase()
          : null;
        const citationUrl = citationDomain ? citationLinks[citationDomain] : null;
        if (citationUrl) {
          return (
            <span key={`citation-${index}`}>
              (<a href={citationUrl} target="_blank" rel="noopener noreferrer" className={ARTICLE_LINK_CLASS}>{part.slice(1, -1)}</a>)
            </span>
          );
        }

        const inlineLink = inlineEntries.find(([label]) => label.toLowerCase() === part.toLowerCase());
        if (inlineLink) {
          return inlineLink[1].startsWith("/")
            ? <Link key={`inline-${index}`} href={inlineLink[1]} className={ARTICLE_LINK_CLASS}>{part}</Link>
            : <a key={`inline-${index}`} href={inlineLink[1]} target="_blank" rel="noopener noreferrer" className={ARTICLE_LINK_CLASS}>{part}</a>;
        }

        return part;
      })}
    </>
  );
}

/**
 * One H2 section of the article body.
 *
 * `id` is what the table of contents links to, so every section must render one
 * — the TOC is built from the same array that is rendered here, which is what
 * keeps the two from drifting apart.
 *
 * The number badge sits **beside** the `<h2>`, never inside it. An `aria-hidden`
 * span inside a heading is still part of `innerText`, so the heading extracted
 * by a scraper or an answer engine read `"01What does the plan change?"` — the
 * same class of bug as JSX welding two words together across a `<br />`. Keeping
 * the badge as a sibling gives the identical visual and a clean heading.
 *
 * Ids must not begin with a digit: `href="#2026-targets"` still navigates, but
 * `querySelector("#2026-targets")` is an invalid selector, which breaks every
 * scripted check of the anchors.
 */
function ArticleSection({ section, index, citationLinks, inlineLinks, sourceLinkAssignments }) {
  return (
    <section id={section.id} className="article-body-section group relative scroll-mt-[150px] !mt-[52px] first:!mt-0 before:absolute before:inset-x-0 before:top-[-27px] before:h-px before:bg-[linear-gradient(90deg,var(--border),color-mix(in_srgb,var(--primary)_34%,transparent),var(--border))] before:content-[''] first:before:hidden">
      <div className="flex items-start gap-[14px]">
        <span aria-hidden="true" className="mt-[2px] flex h-[34px] w-[34px] flex-none items-center justify-center rounded-[11px] bg-[linear-gradient(135deg,var(--primary),var(--accent))] text-[11px] font-extrabold leading-none text-[var(--template-on-primary)] shadow-[0_8px_18px_color-mix(in_srgb,var(--primary)_24%,transparent)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="!text-[clamp(24px,1.35rem+1.15vw,32px)] !leading-[1.15] !tracking-[-.022em] !text-[var(--ink)]">
          {section.heading}
        </h2>
      </div>

      <div className="mt-[18px] grid gap-[15px]">
        {(section.body || []).map((paragraph, index) => (
          <p key={index} className="!m-0 !text-[16px] !leading-[1.85] !text-[var(--muted)]"><ArticleParagraph text={paragraph} citationLinks={citationLinks} inlineLinks={paragraphInlineLinks(inlineLinks, sourceLinkAssignments?.body?.[index])} /></p>
        ))}
      </div>

      {section.subsections?.map((subsection, subsectionIndex) => (
        <div key={subsection.heading} className="mt-[28px] grid gap-[13px]">
          <h3 className="!m-0 !text-[clamp(19px,1.05rem+.55vw,24px)] !font-bold !leading-[1.25] !tracking-[-.015em] !text-[var(--ink)]">
            {subsection.heading}
          </h3>
          {(subsection.body || []).map((paragraph, paragraphIndex) => (
            <p key={`${subsectionIndex}-${paragraphIndex}`} className="!m-0 !text-[16px] !leading-[1.85] !text-[var(--muted)]"><ArticleParagraph text={paragraph} citationLinks={citationLinks} inlineLinks={paragraphInlineLinks(inlineLinks, sourceLinkAssignments?.subsections?.[subsectionIndex]?.[paragraphIndex])} /></p>
          ))}
        </div>
      ))}

      {section.list && (
        <div className="article-checklist mt-[22px] rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-[22px_24px]">
          {section.list.title && (
            <p className="!m-0 !mb-[14px] flex items-center gap-2 !text-[13px] !font-extrabold !leading-[1.4] tracking-[.02em] !text-[var(--ink)]">
              <ListChecks width={16} height={16} aria-hidden="true" className="flex-none text-[var(--primary)]" />
              {section.list.title}
            </p>
          )}
          {section.list.ordered ? (
            <ol className="m-0 grid list-none gap-[11px] p-0">
              {(section.list.items || []).map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-[2px] flex h-[20px] w-[20px] flex-none items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--primary)_13%,transparent)] text-[10px] font-extrabold leading-none text-[var(--primary)]">
                    {index + 1}
                  </span>
                  <span className="!text-[15px] !leading-[1.75] !text-[var(--muted)]"><ArticleParagraph text={item} citationLinks={citationLinks} inlineLinks={paragraphInlineLinks(inlineLinks, sourceLinkAssignments?.listItems?.[index])} /></span>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="m-0 grid list-none gap-[11px] p-0">
              {(section.list.items || []).map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 width={17} height={17} aria-hidden="true" className="mt-[3px] flex-none text-[var(--primary)]" />
                  <span className="!text-[15px] !leading-[1.75] !text-[var(--muted)]"><ArticleParagraph text={item} citationLinks={citationLinks} inlineLinks={paragraphInlineLinks(inlineLinks, sourceLinkAssignments?.listItems?.[index])} /></span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {section.table && <ArticleTable table={section.table} />}

      {section.cta && (
        <div className="mt-[20px] flex flex-wrap items-center gap-3">
          <Link href={section.cta.href} className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--secondary)]">
            {section.cta.label}
            <ArrowUpRight width={16} height={16} aria-hidden="true" />
          </Link>
          {section.cta.note && <span className="text-[13px] leading-[1.6] text-[var(--muted)]">{section.cta.note}</span>}
        </div>
      )}

      {section.image && (
        <figure className="article-inline-image m-0 mt-[24px] overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-[12px]">
          <Image
            src={section.image.src}
            alt={section.image.alt}
            width={section.image.width || 1024}
            height={section.image.height || 1024}
            sizes="(max-width: 620px) calc(100vw - 48px), (max-width: 1080px) 80vw, 760px"
            className="mx-auto h-auto max-h-[640px] w-full max-w-[760px] rounded-[12px] object-contain"
          />
        </figure>
      )}

      {section.map && (
        <figure className="mt-[24px] m-0 overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)]">
          <iframe
            title={section.map.title || "Map to the Brampton immigration office"}
            src={section.map.src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[330px] w-full border-0 max-[620px]:h-[260px]"
          />
          {section.map.caption && <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[13px] leading-[1.6] text-[var(--muted)]">
            <span>{section.map.caption}</span>
            {section.map.href && <a href={section.map.href} target="_blank" rel="noopener noreferrer" className={ARTICLE_LINK_CLASS}>Open in Google Maps</a>}
          </figcaption>}
        </figure>
      )}

      {(section.afterListBody || []).length > 0 && (
        <div className="mt-[18px] grid gap-[15px]">
          {section.afterListBody.map((paragraph, index) => (
            <p key={index} className="!m-0 !text-[16px] !leading-[1.85] !text-[var(--muted)]"><ArticleParagraph text={paragraph} citationLinks={citationLinks} inlineLinks={paragraphInlineLinks(inlineLinks, sourceLinkAssignments?.afterListBody?.[index])} /></p>
          ))}
        </div>
      )}

      {section.callout && (
        <aside className="mt-[22px] flex items-start gap-[14px] rounded-[18px] border border-[color-mix(in_srgb,var(--primary)_26%,var(--border))] bg-[color-mix(in_srgb,var(--primary)_7%,var(--surface))] p-[20px_22px]">
          <Lightbulb width={20} height={20} aria-hidden="true" className="mt-[2px] flex-none text-[var(--primary)]" />
          <div>
            <p className="!m-0 !text-[12px] !font-extrabold !leading-[1.4] tracking-[.14em] uppercase !text-[var(--primary)]">{section.callout.label}</p>
            <p className="!m-0 !mt-[7px] !text-[15px] !leading-[1.75] !text-[var(--ink)]">{section.callout.text}</p>
          </div>
        </aside>
      )}

      {section.related?.length > 0 && (
        <div className="mt-[20px] flex flex-wrap gap-[9px]">
          {section.related.map((link) => (
            <Link key={link.href} href={link.href} className="group inline-flex items-center gap-[7px] rounded-full border border-[var(--border)] bg-[var(--surface)] px-[15px] py-[8px] transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--primary)_55%,var(--border))]">
              <span className="!text-[12.5px] !font-bold !leading-none text-[var(--muted)] group-hover:text-[var(--primary)]">{link.label}</span>
              <ArrowUpRight width={14} height={14} aria-hidden="true" className="text-[var(--primary)]" />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * One markup source, reflowed for narrow screens.
 *
 * Below `lg` each cell prints its own column name and the row stacks: a
 * four-column table at a 390px viewport leaves roughly 88px per column, which
 * is unreadable, and a horizontally scrolling table hides the last column off
 * screen. Two separate markups (a table for desktop, cards for mobile) drift
 * apart and an extraction engine only ever sees one of them, so this keeps a
 * single real `<table>` and changes only its display.
 *
 * `display: block` on `<tr>` / `<td>` drops the implicit table roles from the
 * accessibility tree, so the roles are declared explicitly — that is what keeps
 * the stacked layout announced as a table.
 */
function ArticleTable({ table }) {
  return (
    <figure className="article-table mt-[24px] m-0 overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface)]">
      <figcaption className="border-b border-[var(--border)] bg-[var(--surface-alt)] px-[20px] py-[13px] text-[12px] font-extrabold uppercase tracking-[.13em] text-[var(--primary)] max-[620px]:px-[15px]">
        {table.caption}
      </figcaption>
      <table role="table" className="w-full border-collapse text-left">
        <thead className="hidden lg:table-header-group">
          <tr role="row">
            {table.columns.map((column) => (
              <th key={column} scope="col" role="columnheader" className="border-b border-[var(--border)] px-[18px] py-[12px] text-[11.5px] font-extrabold uppercase tracking-[.1em] text-[var(--ink)]">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} role="row" className="border-b border-[var(--border)] last:border-b-0 max-lg:block max-lg:py-[4px]">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  role="cell"
                  className={`px-[11px] py-[13px] align-top text-[13.5px] leading-[1.6] text-[var(--muted)] lg:px-[18px] lg:text-[14.5px] lg:leading-[1.65] max-lg:block max-lg:px-[15px] max-lg:py-[6px] ${cellIndex === 0 ? "font-bold text-[var(--ink)]" : ""}`}
                >
                  <span className="mb-[3px] block text-[10.5px] font-extrabold uppercase tracking-[.12em] text-[var(--primary)] lg:hidden">
                    {table.columns[cellIndex]}
                  </span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** "On this page" — anchors are built from the sections that actually render. */
function ArticleToc({ toc, sources }) {
  if (toc.length === 0 && sources.length === 0) return null;
  return (
    <nav aria-label="On this page" className="article-toc hidden lg:sticky lg:top-[148px] lg:block">
      {toc.length > 0 && (
        <>
          <Eyebrow>On this page</Eyebrow>
          <ol className="m-0 mt-[16px] grid list-none gap-[2px] border-l border-[var(--border)] p-0 pl-0">
            {toc.map((item, index) => (
              <li key={item.id}>
                <Link href={`#${item.id}`} className="group flex items-baseline gap-[10px] border-l-2 border-transparent py-[7px] pl-[14px] transition-colors duration-200 hover:border-[var(--primary)]">
                  <span className="text-[10px] font-extrabold leading-none text-[color-mix(in_srgb,var(--primary)_70%,var(--muted))]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[13px] font-semibold leading-[1.45] text-[var(--muted)] group-hover:text-[var(--primary)]">
                    {item.heading}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </>
      )}

      {sources.length > 0 && (
        <div className="mt-[30px] border-t border-[var(--border)] pt-[22px]">
          <Eyebrow>Official sources</Eyebrow>
          <ul className="m-0 mt-[14px] grid list-none gap-[11px] p-0">
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-[7px]">
                  <ExternalLink width={13} height={13} aria-hidden="true" className="mt-[4px] flex-none text-[var(--primary)]" />
                  <span className="text-[12.5px] font-semibold leading-[1.5] text-[var(--muted)] group-hover:text-[var(--primary)]">
                    {source.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

/** Collapsible version of the table of contents, for narrow screens. */
function ArticleTocInline({ toc }) {
  if (toc.length === 0) return null;
  return (
    <details className="article-toc-inline mb-10 rounded-[18px] border border-[var(--border)] bg-[var(--surface)] lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-[20px] py-[16px] text-[12px] font-extrabold uppercase tracking-[.14em] text-[var(--primary)]">
        <span className="inline-flex items-center gap-2">
          <BookOpen width={15} height={15} aria-hidden="true" />
          On this page
        </span>
        <span className="text-[11px] font-bold normal-case tracking-normal text-[var(--muted)]">{toc.length} sections</span>
      </summary>
      <ol className="m-0 grid list-none gap-[2px] border-t border-[var(--border)] p-[12px_20px_18px]">
        {toc.map((item, index) => (
          <li key={item.id}>
            <Link href={`#${item.id}`} className="flex items-baseline gap-[10px] py-[7px]">
              <span className="text-[10px] font-extrabold leading-none text-[color-mix(in_srgb,var(--primary)_70%,var(--muted))]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[13.5px] font-semibold leading-[1.45] text-[var(--muted)]">{item.heading}</span>
            </Link>
          </li>
        ))}
      </ol>
    </details>
  );
}

export default function BlogArticlePage({ post, article = null }) {
  const articlePath = `/blog/${post.slug}`;
  const categorySlug = researchCategorySlug(post.category);
  const category = getBlogCategory(categorySlug);
  const cover = getResearchBlogImage(post.slug, post.category);
  const coverPosition = getImageObjectPosition(cover.src);
  const presentation = ARTICLE_PRESENTATION[post.slug];
  const heroBackgroundImage = presentation?.useSitewideHeroBackground
    ? undefined
    : cover.heroSrc
      ? { src: cover.heroSrc, alt: cover.heroAlt }
      : undefined;
  const guidance = CATEGORY_GUIDANCE[categorySlug] || CATEGORY_GUIDANCE["immigration-guides"];
  const reviewed = formatMonth(post.updated || post.date || post.meta?.lastModified);
  const publishedDate = formatFullDate(post.publishedAt);
  const publishedLabel = publishedDate ? `Published ${publishedDate}` : null;
  const updateLabel = post.updatedLabel || (reviewed ? `Last updated ${reviewed}` : null);
  const author = post.author || site.rcic.consultant.nameWithCredential;
  const marketingByline = post.marketingLicensee && post.marketingLicensee !== author
    ? `Published by ${author} · Licensed representative: ${post.marketingLicensee}`
    : `By ${author}`;
  const sourceLinkPlan = buildSourceLinkPlan(article, post);

  // Use editorial selections where available. Other articles lead with their
  // own category and widen to the rest of the library.
  const library = getBlogGroups().flatMap((group) => group.posts).filter((item) => item.path !== articlePath);
  const related = presentation
    ? presentation.relatedPaths.flatMap((path) => library.filter((item) => item.path === path))
    : [
        ...library.filter((item) => item.category.slug === categorySlug),
        ...library.filter((item) => item.category.slug !== categorySlug),
      ].slice(0, 3);

  const wordCount = countArticleWords(article);
  const readingMinutes = Math.max(1, Math.round(wordCount / 220));

  // The TOC is derived from what renders, not from a hand-maintained list, so a
  // new section cannot leave a dead anchor behind — and no rendered section can
  // be left out of the index.
  const toc = article
    ? [
      ...(article.sections || []).map((section) => ({ id: section.id, heading: section.heading })),
      ...(article.glossary?.length ? [{ id: "glossary", heading: "Key terms explained" }] : []),
      ...(article.related?.length ? [{ id: "where-next", heading: "Where to go next" }] : []),
      ...(article.sources?.length ? [{ id: "sources", heading: article.sourcesHeading || "Sources and further reading" }] : []),
      ...(article.faqs?.length ? [{ id: "faq", heading: "Frequently asked questions" }] : []),
    ]
    : [];
  const hasTakeaways = (article?.keyTakeaways || []).length > 0;

  const sources = [...new Map((article?.sources || []).map((source) => [source.url, source])).values()];
  const faqs = (article?.faqs || []).map((faq) => ({ question: faq.question, answer: faq.answer }));
  const hasToc = toc.length > 0 || sources.length > 0;

  return (
    <div className="cmg-template-home cmg-template-blog relative overflow-x-clip bg-[var(--bg)] text-[var(--ink)] text-base leading-[1.65] [--container:min(1220px,calc(100%-40px))] max-[1120px]:[--container:min(1220px,calc(100%-32px))] max-[620px]:[--container:calc(100%-28px)] max-[620px]:text-[15px]" data-concept="nocturne">
      <TemplateMotion />

      <BlogHero
        showPortrait={presentation?.showPortrait}
        backgroundImage={heroBackgroundImage}
        eyebrow={`${post.marketingLicensee ? `${post.marketingLicensee} · ` : ""}Resources · ${post.category}`}
        title={post.articleTitle || post.title}
        lead={post.description}
        chips={[
          { icon: ShieldCheck, label: marketingByline },
          ...(publishedLabel ? [{ icon: CalendarDays, label: publishedLabel }] : []),
          ...(updateLabel ? [{ icon: CalendarDays, label: updateLabel }] : [{ icon: ExternalLink, label: `Official source: ${sourceLabel(post.source)}` }]),
          wordCount > 0
            ? { icon: Clock, label: `${readingMinutes} min read` }
            : { icon: ExternalLink, label: `Official source: ${sourceLabel(post.source)}` },
        ]}
        actions={
          <>
            <TemplateLink path={site.ctas.primary.href} className="btn btn-primary">
              Book a Consultation
              <ArrowUpRight width={18} height={18} aria-hidden="true" />
            </TemplateLink>
            <TemplateLink path="/blog" className="btn btn-secondary">
              Back to all guides
              <ArrowUpRight width={18} height={18} aria-hidden="true" />
            </TemplateLink>
          </>
        }
      />

      <section className={`${coverStyles.coverSection} relative z-[2] pb-[22px] max-[620px]:pb-3`} aria-label="Article cover image">
        <div className="section-inner mx-auto w-[var(--container)]">
          <figure className="relative isolate m-0 aspect-[16/6] overflow-hidden rounded-[26px] border border-[color-mix(in_srgb,var(--template-on-primary)_18%,var(--border))] bg-[var(--secondary)] shadow-[0_24px_70px_color-mix(in_srgb,var(--cmg-template-deep-surface)_42%,transparent)] max-[620px]:aspect-[16/8]">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              quality={75}
              preload
              sizes="(max-width: 620px) calc(100vw - 28px), (max-width: 1120px) calc(100vw - 32px), (max-width: 1260px) calc(100vw - 40px), 1220px"
              className="object-cover [transition:transform_.8s_cubic-bezier(.16,1,.3,1),filter_.5s_ease]"
              style={{ objectPosition: coverPosition }}
            />
            <span className="absolute inset-0 bg-[linear-gradient(100deg,color-mix(in_srgb,var(--cmg-template-deep-surface)_70%,transparent)_0%,transparent_52%,color-mix(in_srgb,var(--primary)_20%,transparent)_100%)]" aria-hidden="true" />
            <figcaption className="absolute inset-x-5 bottom-5 z-[1] flex items-center justify-between gap-4 max-[620px]:inset-x-4 max-[620px]:bottom-4">
              <span className="inline-flex max-w-[78%] items-center rounded-full border border-[color-mix(in_srgb,var(--template-on-primary)_24%,transparent)] bg-[color-mix(in_srgb,var(--cmg-template-deep-surface)_60%,transparent)] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.12em] text-[var(--template-on-primary)] backdrop-blur-[10px]">{post.category}</span>
              <span className="hidden text-[10px] font-extrabold uppercase tracking-[.16em] text-[color-mix(in_srgb,var(--template-on-primary)_72%,transparent)] sm:inline">CMG guide</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {article && (
        <section className="section article-summary relative z-[1] isolate overflow-hidden border-y border-[var(--border)] bg-[linear-gradient(125deg,color-mix(in_srgb,var(--primary)_7%,var(--surface-alt)),var(--surface-alt)_48%,color-mix(in_srgb,var(--accent)_6%,var(--surface-alt)))] py-[64px] max-[880px]:py-[52px] max-[620px]:py-11" aria-labelledby="quick-answer-label">
          <span aria-hidden="true" className="pointer-events-none absolute right-[6%] top-[-180px] z-0 h-[360px] w-[360px] rounded-full bg-[color-mix(in_srgb,var(--primary)_16%,transparent)] blur-[90px] animate-[cmg-template-ambient_10s_ease-in-out_infinite_alternate]" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-[-230px] left-[8%] z-0 h-[360px] w-[360px] rounded-full bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] blur-[90px] animate-[cmg-template-ambient_10s_ease-in-out_infinite_alternate] [animation-delay:-4s]" />
          <div className="section-inner relative z-[1] mx-auto grid w-[var(--container)] max-w-[1080px] grid-cols-1 gap-[18px]">
            <div className="article-quick-answer visual-card relative isolate flex flex-col overflow-hidden rounded-[22px] border border-[color-mix(in_srgb,var(--primary)_34%,var(--border))] bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--primary)_10%,transparent),transparent_40%),linear-gradient(145deg,color-mix(in_srgb,var(--surface)_92%,var(--primary)_8%),var(--surface))] p-[30px_32px] shadow-[var(--shadow-soft)] max-[620px]:p-[24px_22px]">
              <Eyebrow>
                <span id="quick-answer-label">{article.quickAnswerHeading || "Quick answer"}</span>
              </Eyebrow>
              <p id="quick-answer" className="!m-0 !mt-[16px] !text-[clamp(17px,1rem+.45vw,20px)] !font-semibold !leading-[1.68] !text-[var(--ink)]">
                <ArticleParagraph text={article.quickAnswer} citationLinks={article.citationLinks} inlineLinks={paragraphInlineLinks(article.inlineLinks, sourceLinkPlan.quickAnswer)} />
              </p>
              {article.quickAnswerNote !== false && <p className="!m-0 !mt-[18px] flex items-start gap-2 !text-[12.5px] !leading-[1.6] !text-[var(--muted)]">
                <Info width={14} height={14} aria-hidden="true" className="mt-[3px] flex-none text-[var(--primary)]" />
                <span>{article.quickAnswerNote || "General information, not advice on your file. Confirm current requirements before you act."}</span>
              </p>}
              {article.quickAnswerCta && <Link href={article.quickAnswerCta.href} className="mt-[22px] inline-flex self-start items-center gap-2 rounded-full bg-[linear-gradient(125deg,var(--primary),color-mix(in_srgb,var(--primary)_44%,var(--accent)),var(--accent))] px-5 py-3 text-sm font-bold text-[var(--template-on-primary)] shadow-[0_12px_28px_color-mix(in_srgb,var(--primary)_26%,transparent)] transition-[transform,filter,box-shadow] duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_16px_36px_color-mix(in_srgb,var(--primary)_32%,transparent)]">
                {article.quickAnswerCta.label}
                <ArrowUpRight width={16} height={16} aria-hidden="true" />
              </Link>}
              <div className="mt-[24px] flex flex-wrap items-center gap-x-[20px] gap-y-[9px] border-t border-[var(--border)] pt-[18px] max-[980px]:mt-[20px]">
                <span className="inline-flex items-center gap-[7px]">
                  <ShieldCheck width={14} height={14} aria-hidden="true" className="text-[var(--primary)]" />
                  <span className="text-[12.5px] font-bold text-[var(--muted)]">By {post.authorUrl
                    ? <a href={post.authorUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-[var(--border)] underline-offset-2 hover:text-[var(--primary)]">{author}</a>
                    : author}</span>
                </span>
                {post.reviewer && <span className="inline-flex items-start gap-[7px]">
                  <BadgeCheck width={14} height={14} aria-hidden="true" className="mt-[2px] flex-none text-[var(--primary)]" />
                  <span className="text-[12.5px] font-bold leading-[1.5] text-[var(--muted)]">Reviewed by {post.reviewer}</span>
                </span>}
                {publishedLabel && <span className="inline-flex items-center gap-[7px]">
                  <CalendarDays width={14} height={14} aria-hidden="true" className="text-[var(--primary)]" />
                  <span className="text-[12.5px] font-bold text-[var(--muted)]">{publishedLabel}</span>
                </span>}
                {updateLabel && <span className="inline-flex items-center gap-[7px]">
                  <CalendarDays width={14} height={14} aria-hidden="true" className="text-[var(--primary)]" />
                  <span className="text-[12.5px] font-bold text-[var(--muted)]">{updateLabel}</span>
                </span>}
                <a href={post.source} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-[7px]">
                  <ExternalLink width={14} height={14} aria-hidden="true" className="text-[var(--primary)]" />
                  <span className="text-[12.5px] font-bold text-[var(--muted)] group-hover:text-[var(--primary)]">
                    Official source: {sourceLabel(post.source)}
                  </span>
                </a>
              </div>
            </div>

            {article.quickFacts && <ArticleTable table={article.quickFacts} />}

            {hasTakeaways && <div className="article-takeaways visual-card relative isolate flex flex-col overflow-hidden rounded-[22px] border border-[var(--border)] bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_8%,transparent),transparent_42%),linear-gradient(145deg,var(--surface),color-mix(in_srgb,var(--surface)_94%,var(--primary)_6%))] p-[30px_30px] shadow-[var(--shadow-soft)] max-[620px]:p-[24px_22px]">
              <Eyebrow>
                <span id="key-takeaways-label">Key takeaways</span>
              </Eyebrow>
              <ul id="key-takeaways" className="m-0 mt-[16px] grid grid-cols-2 max-[720px]:grid-cols-1 gap-x-[30px] gap-y-[14px] list-none p-0">
                {(article.keyTakeaways || []).map((item, index) => (
                  <li key={index} className="flex items-start gap-[11px]">
                    <CheckCircle2 width={16} height={16} aria-hidden="true" className="mt-[4px] flex-none text-[var(--primary)]" />
                    <span className="text-[13.5px] font-semibold leading-[1.62] text-[var(--ink)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>}
          </div>
        </section>
      )}

      <section className="section relative z-[1] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 reference-blog-article">
        <div className="section-inner mx-auto w-[var(--container)] max-w-[1080px]">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-[.12em]" aria-label="Breadcrumb">
            <Link href="/blog" className="group"><span className="text-[var(--muted)] group-hover:text-[var(--primary)]">Blog</span></Link>
            <span aria-hidden className="text-[var(--border)]">/</span>
            <Link href={`/blog?category=${categorySlug}`} className="group"><span className="text-[var(--muted)] group-hover:text-[var(--primary)]">{category?.label || post.category}</span></Link>
          </nav>

          <div className={`article-layout grid items-start gap-[56px] max-[1023px]:gap-0 ${hasToc ? "grid-cols-[minmax(0,1fr)_256px] max-[1023px]:grid-cols-1" : "grid-cols-1 max-w-[860px]"}`}>
            <div className="min-w-0">
              <ArticleTocInline toc={toc} />

              <article className="service-reading article-reading relative isolate overflow-hidden rounded-[26px] border border-[color-mix(in_srgb,var(--primary)_28%,var(--border))] bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_34%),linear-gradient(145deg,color-mix(in_srgb,var(--surface)_94%,var(--primary)_6%),var(--surface)_58%,color-mix(in_srgb,var(--surface)_97%,var(--accent)_3%))] p-[clamp(24px,3.4vw,42px)] shadow-[0_24px_58px_color-mix(in_srgb,var(--ink)_9%,transparent),0_4px_18px_color-mix(in_srgb,var(--primary)_8%,transparent)] before:absolute before:inset-x-0 before:top-0 before:z-[2] before:h-[4px] before:bg-[linear-gradient(90deg,var(--primary),var(--accent),transparent_86%)] before:content-[''] reveal in">
                {article ? (
                  <>
                    {(article.sections || []).map((section, index) => (
                      <ArticleSection key={section.id} section={section} index={index} citationLinks={article.citationLinks} inlineLinks={article.inlineLinks} sourceLinkAssignments={sourceLinkPlan.sections[section.id]} />
                    ))}

                    {article.glossary?.length > 0 && (
                      <section id="glossary" className="scroll-mt-[150px] !mt-[52px]">
                        <h2 className="flex items-start gap-3 !text-[clamp(24px,1.35rem+1.15vw,32px)] !leading-[1.15] !tracking-[-.022em] !text-[var(--ink)]">
                          <BookOpen width={20} height={20} aria-hidden="true" className="mt-[6px] flex-none text-[var(--primary)]" />
                          <span>Key terms explained</span>
                        </h2>
                        <p className="!m-0 !mt-[14px] !text-[15px] !leading-[1.8] !text-[var(--muted)]">
                          Plain-language definitions for terms used in {post.title}.
                        </p>
                        <dl className="m-0 mt-[20px] grid grid-cols-2 max-[720px]:grid-cols-1 gap-[12px]">
                          {article.glossary.map((entry) => (
                            <div key={entry.term} className="rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-[18px_20px]">
                              <dt className="text-[14px] font-extrabold leading-[1.35] text-[var(--ink)]">{entry.term}</dt>
                              <dd className="m-0 mt-[7px] text-[13.5px] leading-[1.68] text-[var(--muted)]">{entry.definition}</dd>
                            </div>
                          ))}
                        </dl>
                      </section>
                    )}

                    {article.related?.length > 0 && (
                      <section id="where-next" className="scroll-mt-[150px] !mt-[52px]">
                        <h2 className="flex items-start gap-3 !text-[clamp(24px,1.35rem+1.15vw,32px)] !leading-[1.15] !tracking-[-.022em] !text-[var(--ink)]">
                          <ArrowUpRight width={20} height={20} aria-hidden="true" className="mt-[6px] flex-none text-[var(--primary)]" />
                          <span>Where to go next</span>
                        </h2>
                        <p className="!m-0 !mt-[14px] !text-[15px] !leading-[1.8] !text-[var(--muted)]">
                          Compare these connected pages with the next decision raised by {post.title}.
                        </p>
                        <div className="mt-[20px] grid grid-cols-2 max-[720px]:grid-cols-1 gap-[12px]">
                          {article.related.map((link) => (
                            <Link key={link.href} href={link.href} className="group flex items-start justify-between gap-4 rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-[18px_20px] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--primary)_55%,var(--border))]">
                              <span className="grid gap-[5px]">
                                <strong className="text-[14.5px] font-extrabold leading-[1.35] text-[var(--ink)] group-hover:text-[var(--primary)]">{link.label}</strong>
                                {link.note && <small className="text-[12.5px] leading-[1.6] text-[var(--muted)]">{link.note}</small>}
                              </span>
                              <ArrowUpRight width={16} height={16} aria-hidden="true" className="mt-[3px] flex-none text-[var(--primary)]" />
                            </Link>
                          ))}
                        </div>
                      </section>
                    )}

                    {sources.length > 0 && (
                      <section id="sources" className="scroll-mt-[150px] !mt-[52px]">
                        <h2 className="flex items-start gap-3 !text-[clamp(24px,1.35rem+1.15vw,32px)] !leading-[1.15] !tracking-[-.022em] !text-[var(--ink)]">
                          <ExternalLink width={20} height={20} aria-hidden="true" className="mt-[6px] flex-none text-[var(--primary)]" />
                          <span>{article.sourcesHeading || "Sources and further reading"}</span>
                        </h2>
                        <ul className="m-0 mt-[18px] grid list-none gap-[10px] p-0">
                          {sources.map((source) => (
                            <li key={source.url}>
                              <a href={source.url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-[9px]">
                                <ExternalLink width={14} height={14} aria-hidden="true" className="mt-[5px] flex-none text-[var(--primary)]" />
                                <span className="text-[14px] leading-[1.7] text-[var(--muted)] group-hover:text-[var(--primary)]">{source.label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                  </>
                ) : (
                  <>
                    {FALLBACK_SECTIONS.map(({ key, heading, icon: Icon }) => (
                      <section className="!mt-10 first:!mt-0" key={key}>
                        <h2 className="flex items-start gap-3 !text-[clamp(23px,1.25rem+1.1vw,31px)] !leading-[1.15] !tracking-[-.02em] !text-[var(--ink)]">
                          <Icon width={22} height={22} aria-hidden="true" className="mt-1 flex-none text-[var(--primary)]" />
                          {heading}
                        </h2>
                        <p className="!mt-4 !text-[16px] !leading-[1.85] !text-[var(--muted)]">{guidance[key]}</p>
                      </section>
                    ))}

                    <p className="!mt-11 border-l-4 border-[var(--primary)] !pl-5 !text-[15px] !leading-[1.8] !text-[var(--muted)]">
                      Always confirm the current requirements on the{" "}
                      <a href={post.source} target="_blank" rel="noopener noreferrer" className="group">
                        <span className="font-bold text-[var(--primary)] underline underline-offset-2">official source</span>
                      </a>{" "}
                      before acting. This guide is general information, not advice on your file.
                    </p>
                  </>
                )}
              </article>
            </div>

            <ArticleToc toc={toc} sources={sources} />
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <FaqSection
          faqs={faqs}
          eyebrow="Answered directly"
          title={article?.faqHeading || "Questions people ask about this"}
          description={article?.faqDescription ?? `Answers about ${post.title}, with facts to verify against current official instructions.`}
        />
      )}

      {related.length > 0 && (
        <section className="section relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 alt" aria-labelledby="related-guides-title">
          <div className="section-inner mx-auto w-[var(--container)]">
            <header className="section-head grid grid-cols-[.72fr_.42fr] max-[880px]:grid-cols-1 items-end gap-[50px] max-[880px]:gap-[17px] mb-[52px] max-[880px]:mb-[38px] reveal">
              <div>
                <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] uppercase">Keep reading</p>
                <h2 id="related-guides-title" className="max-w-[720px]">Guides that sit next to this one</h2>
              </div>
              <p className="max-w-[430px] text-[var(--muted)] text-[16px] leading-[1.75]">Compare these guides with the next step connected to {post.title}.</p>
            </header>
            <div className="reference-blog-grid grid grid-cols-3 max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1 gap-[18px]">
              {related.map((item, index) => <BlogCard key={item.path} post={item} index={index} />)}
            </div>
          </div>
        </section>
      )}

      <section className="cta-section reference-blog-cta relative isolate overflow-hidden !bg-[linear-gradient(120deg,var(--primary),color-mix(in_srgb,var(--primary)_56%,var(--accent)),var(--accent))] py-[72px]">
        <span aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[-180px] h-[360px] w-[360px] rounded-full bg-white/15 blur-[80px] animate-[cmg-template-ambient_9s_ease-in-out_infinite_alternate]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-[-220px] left-[10%] h-[340px] w-[340px] rounded-full bg-black/10 blur-[80px] animate-[cmg-template-ambient_9s_ease-in-out_infinite_alternate] [animation-delay:-4s]" />
        <div className="cta-shell relative z-[1] flex w-[var(--container)] items-center justify-between gap-10 mx-auto p-0 rounded-none bg-transparent max-[880px]:items-start max-[880px]:flex-col">
          <div>
            <h2 className="!text-[clamp(30px,1.8rem+2.2vw,46px)] max-[880px]:!text-[clamp(30px,5.2vw,40px)] max-[620px]:!text-[clamp(29px,8.6vw,35px)] !leading-none text-[var(--template-on-primary)]">Ready to make the research personal?</h2>
            <p className="!mt-[12px] max-w-[650px] !text-[16px] text-[var(--template-on-primary)]">Discuss how {post.title} applies to your status, evidence and timeline.</p>
          </div>
          <TemplateLink path={site.ctas.primary.href} className="btn !flex-none !px-6 !py-[17px] bg-[var(--template-on-primary)] text-[var(--secondary)] hover:bg-[var(--secondary)] hover:text-[var(--template-on-primary)]">
            Book a Consultation
            <ArrowUpRight width={19} height={19} aria-hidden="true" />
          </TemplateLink>
        </div>
      </section>
    </div>
  );
}
