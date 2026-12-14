import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calculator, CheckCircle2, FileCheck2, ShieldCheck, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { currentPagePath } from "@/config/pageRoutes";
import { site } from "@/config/site";
// import { HERO_SLIDES } from "@/lib/heroSlides";
import { getPageFaqs } from "@/lib/faqs";
import { Block, parseBlocks, RelatedPagesList, rebrand } from "@/components/templates/MarkdownBlocks";
// import HeroCarousel from "./HeroCarousel";
import HeroBackground from "./HeroBackground";
import HeroProofCardCarousel from "./HeroProofCardCarousel";
import ConsultantProfileSection from "./ConsultantProfileSection";
import ServiceImageGallery from "./ServiceImageGallery";
import { getServiceContentImages } from "./ServiceContentImageFrame";
import TemplateMotion from "./TemplateMotion";
// Client Success Gallery — temporarily disabled (not wanted on the site right
// now). The component file is kept at ./LiveSuccessVideos.js for later reuse:
// restore this import and the <LiveSuccessVideos /> call below to bring it back.
// import LiveSuccessVideos from "./LiveSuccessVideos";
import FaqSection from "@/components/sections/FaqSection";
import OinpWorkforceCalculator from "@/components/tools/OinpWorkforceCalculator";
import { getSeoContentBlocks } from "@/lib/seoContent";
import { getKeywordPageExpansionBlocks } from "@/lib/keywordPageExpansions";
import { getKeywordFrameContent } from "@/lib/keywordFrameContent";
import { getFrameSupportContent } from "@/lib/seoBalancedContent";
import { getImageObjectPosition } from "@/lib/imagePresentation";

const href = (path) => currentPagePath(path);

function TemplateLink({ children, path, className = "", ...props }) {
  const buttonSurface = className.includes("btn-primary")
    ? "bg-[var(--primary)] text-[var(--template-on-primary)] shadow-[0_13px_28px_color-mix(in_srgb,var(--primary)_23%,transparent)] hover:bg-[var(--accent)]"
    : className.includes("btn-secondary")
      ? "border-[var(--border)] bg-transparent text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
      : "";
  const classes = className.split(/\s+/).includes("btn") ? `inline-flex items-center justify-center gap-[9px] min-h-12 border border-transparent rounded-[12px] px-5 py-[13px] font-extrabold text-[13px] leading-none transition-[transform,background,border-color,color] duration-[200ms] ease-[ease] hover:translate-y-[-2px] ${buttonSurface} ${className}` : className;
  return <Link href={href(path)} className={classes.trim()} {...props}>{children}</Link>;
}

function ServiceSectionHeading({ eyebrow, title, lead, compact = false }) {
  return (
    <header className={cn("section-head grid grid-cols-[.72fr_.42fr] max-[880px]:grid-cols-1 items-end gap-[50px] max-[880px]:gap-[17px] mb-[42px] reveal", compact && "!block text-center !mb-7")}>
      <div className={cn(compact && "mx-auto")}><p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">{eyebrow}</p><h2 className={cn("max-w-[760px]", compact && "!max-w-none")}>{title}</h2></div>
      {lead && <p className={cn("text-[16px] leading-[1.65]", compact && "mx-auto !text-[16px] !leading-[1.65]")}>{lead}</p>}
    </header>
  );
}

function getLead(page, blocks) {
  const heroBlocks = parseBlocks(page.hero || "");
  return rebrand(heroBlocks.find((block) => block.type === "paragraph")?.text || page.seo?.description || blocks.find((block) => block.type === "paragraph")?.text || "A clear, evidence-led plan for your Canadian immigration goal.");
}

function groupContentBlocks(blocks) {
  const leading = [];
  const sections = [];
  let current = null;

  blocks.forEach((block) => {
    if (block.type === "heading" && block.level === 2) {
      current = [block];
      sections.push(current);
      return;
    }
    if (current) current.push(block);
    else leading.push(block);
  });

  return { leading, sections };
}

function extractRelatedPages(blocks) {
  const contentBlocks = [];
  const relatedBlocks = [];

  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index];
    const nextBlock = blocks[index + 1];
    const isRelatedHeading = block.type === "heading"
      && block.level === 2
      && /^related pages$/i.test(block.text);

    if (isRelatedHeading && nextBlock?.type === "list") {
      relatedBlocks.push(block, nextBlock);
      index += 1;

      // Keep the authored call to action with the relocated Related Pages
      // section when it immediately follows the links.
      const callToAction = blocks[index + 1];
      if (callToAction?.type === "paragraph" && /^CTA\s*:/i.test(callToAction.text)) {
        relatedBlocks.push(callToAction);
        index += 1;
      }
      continue;
    }

    contentBlocks.push(block);
  }

  return { contentBlocks, relatedBlocks };
}

function extractOinpCalculatorSection(blocks, isOinpPage) {
  if (!isOinpPage) return { blocks };

  const calculatorIndex = blocks.findIndex((block) => block.type === "oinpCalculator");
  if (calculatorIndex < 0) return { blocks };

  const descriptionIndex = calculatorIndex - 1;
  const headingIndex = calculatorIndex - 2;
  const hasIntro = blocks[headingIndex]?.type === "heading"
    && blocks[headingIndex]?.level === 2
    && blocks[descriptionIndex]?.type === "paragraph";
  const sectionStart = hasIntro ? headingIndex : calculatorIndex;
  const nextHeadingIndex = calculatorIndex + 1;
  const nextHeading = blocks[nextHeadingIndex];

  // The score breakdown follows the calculator in the authored guide. Keep it
  // as its own article section after moving the interactive tool below the hero.
  const remainingBlocks = blocks.filter((_, index) => index < sectionStart || index > calculatorIndex);
  if (nextHeading?.type === "heading" && nextHeading.level === 3) {
    const retainedIndex = remainingBlocks.indexOf(nextHeading);
    if (retainedIndex >= 0) remainingBlocks[retainedIndex] = { ...nextHeading, level: 2 };
  }

  return { blocks: remainingBlocks };
}

function renderContentBlocks(blocks, prefix, page, tableCounter) {
  let relatedPagesHeading = false;
  return blocks.map((block, index) => {
    if (block.type === "oinpCalculator") {
      return <OinpWorkforceCalculator key={`${prefix}-${block.type}-${index}`} />;
    }
    if (block.type === "heading") {
      relatedPagesHeading = /^related pages$/i.test(block.text);
    } else if (relatedPagesHeading && block.type === "list") {
      relatedPagesHeading = false;
      return <RelatedPagesList key={`${prefix}-${block.type}-${index}`} items={block.items} ordered={block.ordered} />;
    } else {
      relatedPagesHeading = false;
    }
    const tableIndex = block.type === "table" ? tableCounter.value++ : 0;
    return <Block key={`${prefix}-${block.type}-${index}`} block={block} page={page} tableIndex={tableIndex} />;
  });
}

function isFaqSection(section) {
  return section.some((block) => block.type === "heading" && block.level === 2 && /faq|questions people ask|frequently asked/i.test(block.text));
}

function sectionHeading(section) {
  return section.find((block) => block.type === "heading" && block.level === 2)?.text || "";
}

function sectionHasTable(section) {
  return section.some((block) => block.type === "table");
}

function sectionHasParagraph(section) {
  return section.some((block) => block.type === "paragraph" && block.text?.trim());
}

function sectionSummary(section) {
  const paragraph = section.find((block) => block.type === "paragraph" && block.text?.trim());
  if (!paragraph) return "";
  const summary = rebrand(paragraph.text).replace(/\s+/g, " ").trim();
  if (summary.length <= 150) return summary;
  return `${summary.slice(0, 145).replace(/\s+\S*$/, "")}…`;
}

function findFeaturedParagraphSection(sections) {
  const answerSection = sections.findIndex((section) => /^what is\b/i.test(sectionHeading(section)) && sectionHasParagraph(section) && !sectionHasTable(section));
  if (answerSection >= 0) return answerSection;
  return sections.findIndex((section) => sectionHasParagraph(section) && !sectionHasTable(section));
}

function findFeaturedTableSection(sections, paragraphSectionIndex) {
  const candidates = sections
    .map((section, index) => ({ section, index }))
    .filter(({ section, index }) => index !== paragraphSectionIndex && sectionHasTable(section));
  if (candidates.length === 0) return -1;

  // Keep the page's primary route data with the featured table row while
  // leaving any earlier overview tables in their original full-width order.
  const beforeParagraph = candidates.filter(({ index }) => index < paragraphSectionIndex);
  return (beforeParagraph.at(-1) || candidates[0]).index;
}

function addFrameKeywordCopy(section, page) {
  const frameBlocks = page.contentMode === "authored" ? [] : getKeywordFrameContent(page);
  return frameBlocks.length > 0 ? [...section, ...frameBlocks] : section;
}

function ServiceFaqSection({ faqs, isToolPage, id }) {
  return <FaqSection id={id || "faq"} faqs={faqs} description={isToolPage ? "Open a question to understand what the tool can show, what it cannot decide and what to check next." : "Get a concise answer about this pathway and what to verify before you take the next step."} className={isToolPage ? "tool-faq-section" : "service-faq-section"} />;
}

export default function ReferenceServicePage({ page, children, interactivePosition = "bottom", interactiveHeading, interactiveWide = false }) {
  const authoredOnly = page.contentMode === "authored";
  const isBramptonLocation = page.path === "/locations/brampton";
  const isOinpPage = page.path === "/immigrate/ontario-pnp-oinp";
  // Put route-specific keyword sections into the reading flow before the
  // authored route guide. This lets the featured image/text frame use the
  // expanded copy, while the rest of the page still preserves its source
  // content and receives the shared SEO/AEO additions afterward.
  const sourceBlocks = [
    ...(authoredOnly ? [] : getKeywordPageExpansionBlocks(page)),
    ...(page.contentBlocks || parseBlocks(page.content || "")),
    ...(authoredOnly ? [] : getSeoContentBlocks(page)),
  ];
  const { blocks } = extractOinpCalculatorSection(sourceBlocks, isOinpPage);
  const isToolPage = page.path.startsWith("/tools/") || page.path === "/assessment/free-canada-immigration-assessment";
  const isAboutOverviewPage = page.path === "/about/about-commonwealth-migration";
  const lead = getLead(page, blocks);
  const title = rebrand(page.h1);
  const { contentBlocks, relatedBlocks } = extractRelatedPages(blocks);
  const { leading, sections: allSections } = groupContentBlocks(contentBlocks);
  // FAQ content belongs in the shared styled FAQ section below the guide.
  // Keeping authored FAQ blocks in the reading flow creates a second FAQ area
  // and prevents the attached section from showing the page's real answers.
  const sections = allSections.filter((section) => !isFaqSection(section));
  const pageFaqs = getPageFaqs(page);
  const servicePlanCards = isOinpPage
    ? [
        ["Choose the pathway", "Match your NOC TEER category or physician status to the correct Workforce Priority route.", Target],
        ["Check the employer", "Review the job offer, regional revenue and staffing rules, and required evidence before registering.", FileCheck2],
        ["Prepare the EOI", "Compare score factors, track invitation deadlines and keep proof for every point you claim.", ShieldCheck],
      ]
    : [
        ["Diagnose", "Start with the facts, goals, history and deadlines that shape the route.", Target],
        ["Build", "Organize evidence, explanations and forms around the decision-maker’s concern.", FileCheck2],
        ["Protect", "Keep ownership, communication and the next deadline visible from start to finish.", ShieldCheck],
      ];
  const headings = sections
    .flatMap((section) => section
      .filter((block) => block.type === "heading" && block.level >= 2)
      .map((block) => ({ ...block, summary: sectionSummary(section) })))
    .slice(0, 5);
  const showCrsCta = !isOinpPage && /express-entry|crs-calculator|pnp|provincial-nominee/.test(page.path);
  const contentImages = getServiceContentImages(page);
  const guideSupport = page.guideSupport || (isOinpPage
    ? {
        eyebrow: "Ontario PNP eligibility checklist",
        title: "Verify the route against current OINP rules",
        paragraphs: [],
        checks: [
          "Confirm whether you need a TEER 0–3 or TEER 4–5 job offer, or meet the self-employed physician criteria.",
          "Match the employer’s work location to Ontario’s revenue and staffing tier.",
          "Keep evidence for every EOI scoring factor and eligibility requirement.",
          "Check Ontario’s invitation page and application deadlines before submitting.",
        ],
      }
    : isBramptonLocation
    ? {
        eyebrow: "Before you retain immigration help",
        title: "Confirm the person, written scope and fees",
        paragraphs: [],
        checks: [
          "Match the representative’s name and current status with the regulator’s register.",
          "Read the written agreement and confirm which services and fees it covers.",
          "Keep your payment receipts, application number and copies of filed documents.",
          "Treat approval guarantees as a warning sign; the decision-maker controls the result.",
        ],
      }
    : authoredOnly
    ? {
        eyebrow: "Regina planning checklist",
        title: "Verify the route against your situation",
        paragraphs: [],
        checks: [
          "Confirm the exact SINP stream and current intake rules.",
          "Compare actual job duties with NOC and employer evidence.",
          "Check work authorization, job offer and licensing details.",
          "Review current Saskatchewan and federal requirements.",
        ],
      }
    : getFrameSupportContent(page));
  const paragraphImageSection = findFeaturedParagraphSection(sections);
  const tableImageSection = findFeaturedTableSection(sections, paragraphImageSection);
  const tableCounter = { value: 0 };

  const interactiveSection = children && (
    <section className={cn("section relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 alt service-interactive-section", interactivePosition === "top" && "service-interactive-section--top !pt-14 !pb-[4.5rem] max-[640px]:!pt-10 max-[640px]:!pb-12")}>
      <div className={cn("section-inner mx-auto w-[var(--container)] service-interactive-shell", interactivePosition === "top" && !interactiveWide && "max-w-[640px]")}>
        {!interactiveHeading?.hide && <ServiceSectionHeading
          eyebrow={interactiveHeading?.eyebrow ?? "Your next step"}
          title={interactiveHeading?.title ?? "Turn the overview into a focused review"}
          lead={interactiveHeading?.lead ?? "Complete the guided form below and bring the result into a consultation when your situation needs tailored strategy."}
          compact={interactivePosition === "top"}
        />}
        {children}
      </div>
    </section>
  );

  return (
    <div className="cmg-template-home cmg-template-service bg-[var(--bg)] text-[var(--ink)] [--container:min(1220px,calc(100%-40px))] max-[1120px]:[--container:min(1220px,calc(100%-32px))] max-[620px]:[--container:calc(100%-28px)] max-[620px]:text-[15px]" data-concept="nocturne">
      <TemplateMotion />
      <section className="hero service-hero relative isolate before:absolute before:inset-0 before:z-[-2] before:pointer-events-none before:content-[''] after:absolute after:z-[-2] after:pointer-events-none after:content-[''] before:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--cmg-template-deep-surface)_2%,transparent),color-mix(in_srgb,var(--bg)_52%,transparent)_145%)] after:top-[-180px] after:right-[-170px] after:h-[520px] after:w-[520px] after:rounded-full after:bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] after:blur-[80px] w-full overflow-hidden bg-transparent pb-20 min-[881px]:min-h-[max(880px,100svh)]" aria-labelledby="service-hero-title">
        <div className="ambient a" aria-hidden="true" />
        <div className="ambient b" aria-hidden="true" />
        {/* Carousel retained for later use; service pages currently use one fixed hero image. */}
        {/* <HeroCarousel slides={HERO_SLIDES} className="hero-background-carousel z-[-3] w-full min-h-full rounded-[30px] border border-[var(--border)] bg-[var(--secondary)] shadow-[var(--shadow)]" /> */}
        <HeroBackground />
        <div className={cn("hero-layout relative z-[1] grid grid-cols-[minmax(0,1fr)_minmax(420px,.86fr)] max-[1120px]:grid-cols-[minmax(0,1fr)_minmax(360px,.85fr)] max-[880px]:grid-cols-1 items-center max-[880px]:items-start gap-[66px] max-[1120px]:gap-[38px] max-[880px]:gap-[44px] w-[min(1280px,calc(100%-48px))] max-[620px]:w-[var(--container)] mx-auto", page.hideHeroVisual && "!grid-cols-1 !items-start")}>
          <div className={cn("hero-copy relative z-[2] min-w-0 max-[880px]:w-full reveal in", page.hideHeroVisual && "max-w-[980px]")}>
            <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-[''] [text-shadow:0_1px_8px_color-mix(in_srgb,var(--cmg-template-deep-surface)_28%,transparent)]">Licensed Canadian immigration guidance</p>
            <h1 id="service-hero-title" className="max-w-[790px] text-[clamp(42px,2.2rem+3.4vw,66px)] !font-semibold max-[620px]:!font-extrabold !leading-[1.04] !tracking-[-.03em] max-[1120px]:!text-[clamp(36px,4.2vw,48px)] max-[620px]:!text-[clamp(24px,6.7vw,28px)] max-[1023.98px]:text-center max-[1023.98px]:mx-auto text-[var(--template-on-primary)] [text-shadow:0_2px_18px_color-mix(in_srgb,var(--cmg-template-deep-surface)_42%,transparent),0_1px_2px_color-mix(in_srgb,var(--cmg-template-deep-surface)_55%,transparent)]">{title}</h1>
            {page.author ? (
              <p className="m-0 mt-4 text-xs font-semibold text-[color-mix(in_srgb,var(--template-on-primary)_78%,transparent)] max-[1023.98px]:text-center">
                By <a href={page.author.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{page.author.name}, {page.author.credential}</a>{page.lastUpdatedLabel ? ` · ${page.lastUpdatedLabel}` : ""}
              </p>
            ) : page.lastUpdatedLabel ? (
              <p className="m-0 mt-3 text-xs font-semibold text-[color-mix(in_srgb,var(--template-on-primary)_72%,transparent)] max-[1023.98px]:text-center">{page.lastUpdatedLabel}</p>
            ) : null}
            {page.quickAnswer ? (
              <aside className="mt-6 max-w-[820px] rounded-[16px] bg-[var(--template-on-primary)] px-6 py-5 text-[var(--ink)] shadow-[0_16px_40px_color-mix(in_srgb,var(--cmg-template-deep-surface)_24%,transparent)] max-[620px]:px-4 max-[620px]:py-4" aria-label="Quick answer">
                <span className="block text-[10px] font-extrabold uppercase tracking-[.15em] text-[var(--primary)]">Quick answer</span>
                <p className="!m-0 !mt-2 !text-[14px] !leading-[1.75] !text-[var(--ink)]">{page.quickAnswer}</p>
              </aside>
            ) : (
              <p className="lead max-w-[680px] max-[1023.98px]:text-center max-[1023.98px]:mx-auto !mt-6 text-[color-mix(in_srgb,var(--template-on-primary)_82%,transparent)] [text-shadow:0_1px_10px_color-mix(in_srgb,var(--cmg-template-deep-surface)_48%,transparent)] text-[17px] leading-[1.8] max-[620px]:text-[15px]">{lead}</p>
            )}
            <div className="hero-actions flex flex-wrap gap-3 mt-[30px] max-[768px]:!flex max-[768px]:!flex-col max-[768px]:!items-center max-[768px]:!gap-3 max-[768px]:!mt-6">
              <TemplateLink path={page.heroPrimaryCta?.href || site.ctas.primary.href} className="btn btn-primary max-[768px]:!w-full max-[768px]:!min-h-[52px] max-[768px]:!px-[22px] max-[768px]:!py-[14px] max-[768px]:!rounded-[14px] max-[768px]:!text-[14px]">{page.heroPrimaryCta?.label || (isBramptonLocation ? "Book a free consultation" : "Book a Consultation")} <ArrowRight width={18} height={18} aria-hidden="true" /></TemplateLink>
              {page.heroSecondaryCta && <Link href={page.heroSecondaryCta.href} className="btn btn-secondary inline-flex items-center justify-center gap-[9px] min-h-12 rounded-[12px] border border-[var(--border)] bg-transparent px-5 py-[13px] text-[13px] font-extrabold leading-none text-[var(--template-on-primary)] transition hover:border-[var(--template-on-primary)]">{page.heroSecondaryCta.label}</Link>}
              {isOinpPage && <Link href="#oinp-calculator" className="btn btn-secondary inline-flex items-center justify-center gap-[9px] min-h-12 rounded-[12px] border border-[var(--border)] bg-transparent px-5 py-[13px] text-[13px] font-extrabold leading-none text-[var(--ink)] transition hover:border-[var(--primary)] hover:text-[var(--primary)] max-[768px]:!w-auto max-[768px]:!min-h-10 max-[768px]:!px-[18px] max-[768px]:!py-[9px] max-[768px]:!rounded-full max-[768px]:!text-[12.5px]">Estimate my OINP score <Calculator width={18} height={18} aria-hidden="true" /></Link>}
              {showCrsCta && <TemplateLink path="/tools/crs-calculator" className="btn btn-secondary max-[768px]:!w-auto max-[768px]:!min-h-10 max-[768px]:!px-[18px] max-[768px]:!py-[9px] max-[768px]:!rounded-full max-[768px]:!text-[12.5px]">Check your CRS <Calculator width={18} height={18} aria-hidden="true" /></TemplateLink>}
            </div>
          </div>
          {!page.hideHeroVisual && <div className="hero-visual self-start relative w-full min-h-[530px] max-[880px]:static max-[880px]:min-h-0 max-[880px]:transform-none max-[880px]:mt-[26px] reveal in">
            <HeroProofCardCarousel pagePath={page.path} ariaLabel={isBramptonLocation ? "Brampton immigration services and CICC credentials" : undefined} />
          </div>}
        </div>
      </section>

      {page.onThisPage?.length > 0 && (
        <nav className="relative z-[2] mx-auto -mt-10 mb-10 w-[var(--container)] rounded-[16px] border border-[var(--border)] bg-[var(--surface)] px-5 py-4 shadow-[var(--shadow-soft)] max-[620px]:px-4" aria-label="On this page">
          <p className="m-0 mb-3 text-[10px] font-extrabold uppercase tracking-[.15em] text-[var(--primary)]">On this page</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {page.onThisPage.map((item) => (
              <li key={item.id}>
                <Link href={`#${item.id}`} className="inline-flex min-h-10 items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-[12px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {interactivePosition === "top" && interactiveSection}

      {!isBramptonLocation && !page.hideServicePlanSection && <section className="section relative z-[1] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16">
        <div className="section-inner mx-auto w-[var(--container)]">
          <ServiceSectionHeading eyebrow={isOinpPage ? "Ontario PNP planning" : "A sharper service plan"} title={isOinpPage ? "The OINP checks to complete before applying" : "Built around the decision your file needs"} lead={`Use the guide below to review ${title} requirements, evidence and next steps.`} />
          <div className="service-grid grid grid-cols-3 max-[1120px]:grid-cols-2 max-[620px]:grid-cols-1 gap-[15px]">
            {servicePlanCards.map(([heading, description, Icon], index) => <article className="service-card relative flex min-h-[220px] flex-col overflow-hidden p-[25px] max-[620px]:min-h-0 max-[620px]:p-5 rounded-[20px] reveal before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:rounded-[20px_20px_0_0] before:bg-[linear-gradient(90deg,var(--primary),var(--accent))] before:origin-left before:scale-x-[.28] before:transition-transform before:duration-[400ms] before:ease-[cubic-bezier(.2,.8,.2,1)] before:content-[''] hover:before:scale-x-100" key={heading} style={{ '--delay': `${index * 60}ms` }}><span className="icon-box inline-flex h-[46px] w-[46px] items-center justify-center rounded-[14px] m-0 bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] text-[var(--primary)]"><Icon width={22} height={22} aria-hidden="true" /></span><h3 className="m-[9px_0_8px] text-[var(--ink)] text-[19px] font-extrabold !leading-[1.25] tracking-normal">{heading}</h3><p className="m-0 text-[var(--muted)] text-[14px] leading-[1.65]">{description}</p><ArrowUpRight className="self-end mt-auto" width={18} height={18} aria-hidden="true" /></article>)}
          </div>
        </div>
      </section>}

      {!isBramptonLocation && !page.hideServiceImageGallery && <ServiceImageGallery page={page} />}

      {/* Keep the page's primary interaction close to the visual route guide.
          Supporting explanation and related content follow below it. */}
      {interactivePosition !== "top" && interactiveSection}

      {!page.hideServiceRouteGuide && <section className="section relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 alt">
        <div className="section-inner mx-auto w-[var(--container)] service-route-layout grid grid-cols-[.82fr_1.18fr] items-center gap-[46px] max-[880px]:grid-cols-1 max-[880px]:gap-[35px]">
          <div className="service-route-copy reveal"><p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">{isBramptonLocation ? "Brampton office and services" : "What this service covers"}</p><h2 className="max-w-[590px]">{isBramptonLocation ? "Plan the next step with clear local details" : "Map the requirements to your next move"}</h2><p className="!max-w-[520px] !m-[18px_0_0] !text-[var(--muted)] !text-[15px] !leading-[1.8]">{isBramptonLocation ? "Jump to office information, service options, the consultation process and questions from Brampton clients." : `Jump to the section that matches your current question about ${title}.`}</p><TemplateLink path={site.ctas.primary.href} className="btn btn-primary !mt-[25px]">{isBramptonLocation ? "Book a free consultation" : "Talk through your file"} <ArrowUpRight width={18} height={18} aria-hidden="true" /></TemplateLink></div>
          <ol className="guide-list service-route-list block m-0 p-0 list-none border-t border-[var(--border)]">{headings.map((heading, index) => <li className="reveal grid grid-cols-[46px_1fr_24px] items-center gap-4 border-b border-[var(--border)] py-[18px]" key={`${heading.text}-${index}`} style={{ '--delay': `${index * 50}ms` }}><span className="text-[var(--primary)] text-[11px] font-extrabold leading-none">0{index + 1}</span><div><strong className="!text-[var(--ink)] !text-[15px] !font-bold !leading-normal">{rebrand(heading.text)}</strong>{heading.summary && <p className="!m-[3px_0_0] !text-[var(--muted)] !text-[13px] !leading-[1.65]">{heading.summary}</p>}</div><ArrowUpRight className="text-[var(--primary)]" width={18} height={18} aria-hidden="true" /></li>)}</ol>
        </div>
      </section>}

      <section className="section relative z-[1] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 service-reading-section">
        <div className="section-inner mx-auto w-[90%] max-[880px]:w-[calc(100%-48px)] max-[620px]:w-[var(--container)] service-reading-shell">
          <ServiceSectionHeading
            eyebrow={page.contentEyebrow || (isBramptonLocation ? "Brampton immigration support" : "Your service guide")}
            title={page.contentTitle || (isBramptonLocation ? "Office details, services and what to expect" : "The details that move the file forward")}
            lead={page.contentLead || (isBramptonLocation ? "Review the services, office information and practical checks that help you decide what to do next." : `The sections below explain ${title} and point to the details to verify before applying.`)}
          />
          <article className="service-reading w-full max-w-none mx-auto reveal in">
            <div className="service-reading-layout grid grid-cols-[minmax(0,1.55fr)_minmax(300px,.9fr)] items-start gap-[42px] max-[1120px]:grid-cols-1 max-[1120px]:gap-9 max-[620px]:gap-7">
              <div className="service-reading-copy min-w-0">
                {renderContentBlocks(leading, "leading", page, tableCounter)}
                {sections.map((section, index) => {
                  const keepFrameCopy = !authoredOnly && paragraphImageSection >= 0 && tableImageSection >= 0 && index === tableImageSection;
                  const blocks = keepFrameCopy ? addFrameKeywordCopy(section, page) : section;
                  return (
                    <div className="service-content-full-width w-full" key={`content-section-${index}`}>
                      {renderContentBlocks(blocks, `full-${index}`, page, tableCounter)}
                      {keepFrameCopy && (
                        <div className="service-guide-context mt-7 border-t border-[var(--border)] pt-6">
                          <span className="block text-[10px] font-extrabold uppercase tracking-[.16em] text-[var(--primary)]">More context for this route</span>
                          {guideSupport.paragraphs.map((paragraph, paragraphIndex) => (
                            <p key={`guide-context-${paragraphIndex}`} className="!mt-3 !max-w-[76ch] !text-[14px] !leading-[1.75] !text-[var(--muted)]">{paragraph}</p>
                          ))}
                          {guideSupport.localContext && (
                            <aside className="mt-5 rounded-[16px] border border-[color-mix(in_srgb,var(--primary)_22%,var(--border))] bg-[var(--surface)] p-5">
                              <span className="block text-[10px] font-extrabold uppercase tracking-[.14em] text-[var(--primary)]">{guideSupport.localContext.eyebrow}</span>
                              <p className="!mt-3 !max-w-[76ch] !text-[14px] !leading-[1.65] !text-[var(--muted)]">{guideSupport.localContext.intro}</p>
                              <ul className="m-0 mt-3 grid gap-2 pl-5 text-[13px] leading-[1.55] text-[var(--muted)]">
                                {guideSupport.localContext.items.map((item) => <li key={item}>{item}</li>)}
                              </ul>
                            </aside>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <aside className="service-reading-rail grid gap-4 self-start min-[1121px]:sticky min-[1121px]:top-[132px]" aria-label={isBramptonLocation ? "Checks before retaining immigration help" : `${title} visual guide and key checks`}>
                {!isBramptonLocation && !page.hideServiceReadingImage && <figure className="service-reading-visual group relative m-0 aspect-[16/10] min-h-[220px] overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-soft)] isolate">
                  <Image
                    src={contentImages[0].src}
                    alt={contentImages[0].alt}
                    fill
                    quality={75}
                    sizes="(max-width: 1120px) 100vw, (max-width: 1440px) 38vw, 480px"
                    className="object-cover transition-transform duration-[700ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
                    style={{ objectPosition: contentImages[0].objectPosition || getImageObjectPosition(contentImages[0].src) }}
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_28%,color-mix(in_srgb,var(--cmg-template-deep-surface)_88%,transparent))]" />
                  <figcaption className="absolute inset-x-5 bottom-5 z-[1] grid gap-2 text-[var(--template-on-primary)]">
                    <span className="text-[12px] font-extrabold uppercase tracking-[.14em] text-[var(--primary)]">{contentImages[0].label}</span>
                    <span className="!max-w-none text-[13px] leading-[1.6] text-[color-mix(in_srgb,var(--template-on-primary)_82%,transparent)]">{contentImages[0].caption}</span>
                  </figcaption>
                </figure>}

                <div className="service-reading-checks rounded-[20px] border border-[color-mix(in_srgb,var(--primary)_25%,var(--border))] bg-[var(--bg)] p-[22px_24px] max-[620px]:p-5">
                  <span className="block text-[10px] font-extrabold uppercase tracking-[.16em] text-[var(--primary)]">{guideSupport.eyebrow}</span>
                  <strong className="mt-3 block text-[18px] font-bold leading-[1.3] tracking-[-.015em] text-[var(--ink)]">{guideSupport.title}</strong>
                  <ul className="m-0 mt-5 grid list-none gap-3 border-t border-[var(--border)] pt-4 p-0">
                    {guideSupport.checks.slice(0, 4).map((check) => (
                      <li className="flex items-start gap-2.5" key={check}>
                        <CheckCircle2 width={16} height={16} aria-hidden="true" className="mt-[2px] flex-none text-[var(--primary)]" />
                        <span className="text-[13px] leading-[1.55] text-[var(--muted)]">{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </article>
        </div>
      </section>

      {isAboutOverviewPage && <ConsultantProfileSection id="licensed-rcic-about" />}

      {relatedBlocks.length > 0 && (
        <section className="section relative z-[1] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 service-related-section">
          <div className="section-inner mx-auto w-[var(--container)] service-related-shell max-w-[1020px]">
            <article className="service-reading max-w-[900px] mx-auto">
              {renderContentBlocks(relatedBlocks, "related", page, tableCounter)}
            </article>
          </div>
        </section>
      )}

      {pageFaqs.length > 0 && <ServiceFaqSection faqs={pageFaqs} isToolPage={isToolPage} id={page.faqSectionId} />}

      <section id={page.closingCta?.id} className="cta-section py-[72px]"><div className="cta-shell flex items-center justify-between max-[880px]:items-start max-[880px]:flex-col !w-[var(--container)] !gap-10 mx-auto !p-0 !rounded-none !bg-transparent"><div><h2 className="!text-[clamp(30px,1.8rem+2.2vw,46px)] max-[880px]:!text-[clamp(30px,5.2vw,40px)] max-[620px]:!text-[clamp(29px,8.6vw,35px)] !leading-none !text-[var(--template-on-primary)]">{page.closingCta?.title || (isBramptonLocation ? "Book a free consultation in Brampton" : "Ready to make the next step clearer?")}</h2><p className="!mt-3 !max-w-[650px] !text-[16px] !text-[color-mix(in_srgb,var(--template-on-primary)_80%,transparent)]">{page.closingCta?.description || (isBramptonLocation ? "Bring your key dates and records. Meet with us at the Brampton office or online." : "Bring the key dates and records behind your question to a focused review.")}</p></div><TemplateLink path={page.closingCta?.href || site.ctas.primary.href} className="btn !flex-none !px-6 !py-[17px] !bg-[var(--template-on-primary)] !text-[var(--cmg-dark-secondary)]">{page.closingCta?.label || (isBramptonLocation ? "Book a free consultation" : "Book a Consultation")} <ArrowRight width={19} height={19} aria-hidden="true" /></TemplateLink></div></section>

      {!page.hideTransitionSection && <section className="service-transition-section border-t border-b border-[var(--template-border)] bg-[var(--template-secondary)] text-[var(--template-ink)] py-[58px] max-[620px]:py-11" aria-labelledby="service-transition-title">
        <div className="service-transition-shell grid grid-cols-[minmax(0,1.08fr)_minmax(360px,.92fr)] items-center gap-12 w-[var(--container)] mx-auto max-[880px]:grid-cols-1 max-[880px]:gap-7 max-[620px]:gap-6">
          <div className="service-transition-copy">
            <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">{isBramptonLocation ? "Brampton immigration resources" : "Keep exploring your pathway"}</p>
            <h2 id="service-transition-title" className="!max-w-[620px] !text-[var(--template-ink)] !text-[clamp(27px,1.55rem+1.7vw,40px)] max-[880px]:!text-[clamp(30px,5.2vw,40px)] max-[620px]:!text-[clamp(29px,8.6vw,35px)] !leading-[1.08]">{isBramptonLocation ? "Explore services and practical guides" : "Make the next decision with better context"}</h2>
            <p className="!max-w-[590px] !m-[13px_0_0] !text-[var(--template-muted)] !text-[14px] !leading-[1.75]">{isBramptonLocation ? "Start with the pathway that matches your goal, then confirm current eligibility and timelines." : `Compare ${title} with the related tools and pathways linked below.`}</p>
          </div>
          <nav className="service-transition-links grid gap-[10px]" aria-label="Continue exploring">
            <TemplateLink path={site.ctas.tools.href} className="service-transition-link flex items-center justify-between gap-5 rounded-[14px] border border-[var(--template-border)] bg-[color-mix(in_srgb,var(--template-ink)_4%,var(--template-secondary))] p-[16px_18px] text-[var(--template-ink)] transition-[border-color,background,transform] duration-[250ms] ease-in-out hover:border-[var(--template-primary)] hover:bg-[color-mix(in_srgb,var(--template-primary)_10%,var(--template-secondary))] hover:translate-x-1">
              <span className="grid gap-1"><strong className="text-[14px] leading-[1.25]">{isBramptonLocation ? "Use free immigration tools" : "Explore free tools"}</strong><small className="text-[var(--template-muted)] text-[11px] leading-[1.4]">{isBramptonLocation ? "Organize your documents and review preliminary options." : "Start with practical numbers and checklists."}</small></span>
              <ArrowUpRight className="text-[var(--template-primary)] flex-none" width={18} height={18} aria-hidden="true" />
            </TemplateLink>
            <TemplateLink path="/" className="service-transition-link flex items-center justify-between gap-5 rounded-[14px] border border-[var(--template-border)] bg-[color-mix(in_srgb,var(--template-ink)_4%,var(--template-secondary))] p-[16px_18px] text-[var(--template-ink)] transition-[border-color,background,transform] duration-[250ms] ease-in-out hover:border-[var(--template-primary)] hover:bg-[color-mix(in_srgb,var(--template-primary)_10%,var(--template-secondary))] hover:translate-x-1">
              <span className="grid gap-1"><strong className="text-[14px] leading-[1.25]">{isBramptonLocation ? "Browse immigration services" : "View all pathways"}</strong><small className="text-[var(--template-muted)] text-[11px] leading-[1.4]">{isBramptonLocation ? "Compare family, study, work, visit and permanent residence options." : "Compare immigration routes and services."}</small></span>
              <ArrowUpRight className="text-[var(--template-primary)] flex-none" width={18} height={18} aria-hidden="true" />
            </TemplateLink>
          </nav>
        </div>
      </section>}
    </div>
  );
}
