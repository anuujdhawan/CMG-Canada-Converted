import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BadgeDollarSign,
  BookOpenCheck,
  BriefcaseBusiness,
  Calculator,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  ListChecks,
  Map,
  MapPin,
  Search,
  ShieldCheck,
  Timer,
  Wheat,
  Zap} from "lucide-react";
import { site } from "@/config/site";
import { currentPagePath } from "@/config/pageRoutes";
// import { HERO_SLIDES } from "@/lib/heroSlides";
// import HeroCarousel from "./HeroCarousel";
import CmgHero from "./CmgHero";
import ConsultantProfileSection from "./ConsultantProfileSection";
import PaymentTrustSection from "./PaymentTrustSection";
// Client Success Gallery — temporarily disabled (not wanted on the site right
// now). The component file is kept at ./LiveSuccessVideos.js for later reuse:
// restore this import and the <LiveSuccessVideos /> call below to bring it back.
// import LiveSuccessVideos from "./LiveSuccessVideos";
import LatestBlogsCarousel from "./LatestBlogsCarousel";
import TemplateMotion from "./TemplateMotion";
import FaqSection from "@/components/sections/FaqSection";
import { getPageFaqs } from "@/lib/faqs";

const href = (path) => currentPagePath(path);

const SERVICES = [
  ["Permanent residence", "Express Entry & PR", "Review eligibility, CRS factors, profile preparation and the permanent residence application after an invitation.", "/immigrate/express-entry", BadgeCheck],
  ["Provincial programs", "Provincial nominees", "Compare streams in participating provinces and territories and check their current requirements.", "/immigrate/provincial-nominee-program-all-provinces-consolidated", MapPin],
  ["Work in Canada", "Work permits", "Review employer-specific and open work permits, LMIA requirements and extensions.", "/work-and-study/canada-work-permit-overview", BriefcaseBusiness],
  ["Study in Canada", "Study permits", "Check permit requirements, any applicable attestation letter and post-graduation work options.", "/work-and-study/canada-study-permit", GraduationCap],
  ["Bring family to Canada", "Family sponsorship", "Prepare a sponsorship application for a spouse, partner, child or other eligible relative.", "/sponsor/family-sponsorship-overview-all-categories", HeartHandshake],
  ["Visit Canada", "Visitor visas & Super Visa", "Review visitor documents and the Super Visa requirements for parents and grandparents.", "/visit/visitor-visa-trv-and-super-visa-combined", MapPin],
  ["Complex cases", "Refusals & fairness letters", "Review the reasons for a refusal, evidence gaps and deadlines for a possible response.", "/inadmissibility-and-appeals/refusal-and-pfl-response", BookOpenCheck],
  ["Canadian status", "PR cards & citizenship", "Review citizenship applications, permanent resident card renewals and travel documents.", "/citizenship/pr-card-renewal-and-citizenship-combined-overview", FileCheck2],
  ["Entrepreneurs", "Business immigration", "Check the current intake status and requirements for federal and provincial business programs.", "/immigrate/business-immigration-and-start-up-visa", BadgeDollarSign],
];

const GUIDE_ITEMS = [
  ["Brampton office details", "Find our address, hours, parking and consultation options.", "/locations/brampton"],
  ["Immigration guides", "Browse guides to permanent residence, temporary permits, family sponsorship and other Canadian pathways.", "/blog"],
  ["Processing times", "Find the official processing time checker and learn what the estimates cover.", "/blog/canada-immigration-processing-times"],
  ["Calculators and checklists", "Estimate your CRS score, review broad PNP options and organize application documents.", "/tools/canada-immigration-calculators"],
  ["Employer services", "Explore LMIA requirements, the Global Talent Stream and employer compliance.", "/work-and-study/lmia-and-employer-services-overview"],
];

const CONSULTATION_STEPS = [
  ["Request a consultation", "Choose a meeting at the Brampton office or online and tell us what you need help with."],
  ["Bring the key details", "Have your current status, relevant documents and any decision letters or deadlines ready."],
  ["Review your options", "Discuss your goal, the routes that may fit and what evidence you would need."],
  ["Agree on scope and fees", "If you choose to proceed, review the proposed work and a written quote showing professional and government fees separately before signing."],
];

function TemplateLink({ children, path, className = "", ...props }) {
  const buttonSurface = className.includes("btn-primary")
    ? "bg-[var(--primary)] text-[var(--template-on-primary)] shadow-[0_13px_28px_color-mix(in_srgb,var(--primary)_23%,transparent)] hover:bg-[var(--accent)]"
    : className.includes("btn-secondary")
      ? "border-[var(--border)] bg-transparent text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
      : "";
  const classes = className.split(/\s+/).includes("btn") ? `inline-flex items-center justify-center gap-[9px] min-h-12 border border-transparent rounded-[12px] px-5 py-[13px] font-extrabold text-[13px] leading-none transition-[transform,background,border-color,color] duration-[200ms] ease-[ease] hover:translate-y-[-2px] ${buttonSurface} ${className}` : className;
  return <Link href={href(path)} className={classes.trim()} {...props}>{children}</Link>;
}

function SectionHeading({ eyebrow, title, lead, className = "" }) {
  return (
    <header className={`section-head grid grid-cols-[.72fr_.42fr] max-[880px]:grid-cols-1 items-end gap-[50px] max-[880px]:gap-[17px] mb-[42px] reveal ${className}`.trim()}>
      <div>
        {eyebrow && <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">{eyebrow}</p>}
        <h2 className={`max-w-[760px] ${className.includes("pathways-section-head") ? "!text-[var(--template-on-primary)] !text-[clamp(34px,1.9rem+3.2vw,56px)] !leading-[1.04] [text-shadow:0_2px_18px_color-mix(in_srgb,var(--cmg-template-deep-surface)_36%,transparent)] max-[880px]:!text-[clamp(32px,5.2vw,40px)] max-[620px]:!text-[clamp(31px,8.6vw,36px)]" : ""}`.trim()}>{title}</h2>
      </div>
      {lead && <p className="!text-[16px] !leading-[1.65]">{lead}</p>}
    </header>
  );
}

function IconBox({ icon: Icon, className = "" }) {
  return <span className={`icon-box inline-flex h-[46px] w-[46px] items-center justify-center rounded-[14px] m-0 bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] text-[var(--primary)] ${className}`.trim()}><Icon width={22} height={22} aria-hidden="true" /></span>;
}

export default function ReferenceHomepage({ page, heroData }) {
  const pageDataTitle = heroData?.title || page?.h1;
  const pageDataLead = heroData?.leadBlock?.text || page?.seo?.description;
  const heroTitle = pageDataTitle || "Licensed Immigration Consultant (RCIC) in Brampton, Ontario";
  const heroLead = pageDataLead || `Meet with ${site.rcic.consultant.nameWithCredential} (licence ${site.rcic.number}) at our Brampton office or online. ${site.name} helps with Canadian immigration applications and refusals.`;

  return (
    <div className="cmg-template-home relative overflow-hidden bg-[var(--bg)] text-[var(--ink)] text-base leading-[1.65] [--container:min(1220px,calc(100%-40px))] max-[1120px]:[--container:min(1220px,calc(100%-32px))] max-[620px]:[--container:calc(100%-28px)] max-[620px]:text-[15px]" data-concept="nocturne">
      <TemplateMotion />
      <CmgHero
        id="hero-title"
        eyebrow="Brampton-based · Online consultations worldwide"
        title={heroTitle}
        lead={heroLead}
        primaryAction={{
          href: href(site.ctas.primary.href),
          label: "Book a Consultation",
          icon: <ArrowRight width={18} height={18} aria-hidden="true" />,
          className: "max-[768px]:!w-full max-[768px]:!min-h-[52px] max-[768px]:!px-[22px] max-[768px]:!py-[14px] max-[768px]:!rounded-[14px] max-[768px]:!text-[14px] max-[640px]:!p-[15px]",
        }}
        secondaryAction={{
          href: href("/tools/crs-calculator-canada"),
          label: "Check your CRS",
          icon: <Calculator className="max-[768px]:!h-[14px] max-[768px]:!w-[14px]" width={18} height={18} aria-hidden="true" />,
          className: "max-[768px]:!w-auto max-[768px]:!min-h-10 max-[768px]:!px-[18px] max-[768px]:!py-[9px] max-[768px]:!rounded-full max-[768px]:!text-[12.5px] max-[768px]:!bg-[color-mix(in_srgb,var(--template-on-primary)_8%,transparent)] max-[768px]:!border-[color-mix(in_srgb,var(--template-on-primary)_22%,transparent)] max-[768px]:!shadow-none max-[768px]:[&:hover]:!bg-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)] max-[768px]:[&:hover]:!border-[color-mix(in_srgb,var(--template-on-primary)_34%,transparent)] max-[768px]:[&:hover]:!transform-none max-[768px]:[&:focus-visible]:!bg-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)] max-[768px]:[&:focus-visible]:!border-[color-mix(in_srgb,var(--template-on-primary)_34%,transparent)] max-[768px]:[&:focus-visible]:!transform-none",
        }}
      />

      {/* Directly under the hero: this is the first thing a visitor meets after
          scrolling, so the licensed consultant leads the page rather than
          appearing eight sections further down. */}
      <ConsultantProfileSection />

      <section className="section relative z-[1] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16" id="pathways">
        <div className="section-inner mx-auto w-[var(--container)]" id="services">
          <SectionHeading className="pathways-section-head" title="Canadian immigration services" lead="Find the service that fits your goal and see what to prepare before you apply." />
          <div className="path-grid grid grid-cols-3 gap-[18px] max-[1120px]:grid-cols-2 max-[620px]:grid-cols-1">
            {SERVICES.map(([overline, title, description, path, Icon], index) => (
              <TemplateLink key={title} path={path} className="path-card relative flex min-h-[330px] flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-7 reveal shadow-[var(--shadow-soft)] [transition:transform_.35s_cubic-bezier(.2,.8,.2,1),border-color_.35s,box-shadow_.35s] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-[var(--primary)] before:origin-left before:scale-x-[.28] before:transition-transform before:duration-[400ms] before:ease-[cubic-bezier(.2,.8,.2,1)] before:content-[''] hover:before:scale-x-100 after:absolute after:right-[-80px] after:top-[-80px] after:size-[160px] after:rounded-full after:border after:border-[color-mix(in_srgb,var(--primary)_25%,transparent)] after:content-[''] after:transition-[right,bottom,border-color] after:duration-500 after:ease-[ease] hover:-translate-y-[5px] hover:border-[color-mix(in_srgb,var(--primary)_45%,var(--border))] hover:shadow-[var(--shadow-soft)] hover:after:top-[-55px] hover:after:right-[-55px] hover:after:bottom-auto hover:after:border-[color-mix(in_srgb,var(--primary)_50%,transparent)]" style={{ "--delay": `${index * 45}ms` }}>
                <span className="card-number absolute top-6 right-[26px] text-[var(--primary)] text-[11px] font-extrabold leading-none tracking-[.14em]">0{index + 1}</span>
                <IconBox icon={Icon} className="!h-12 !w-12 border border-[color-mix(in_srgb,var(--primary)_19%,transparent)]" />
              <span className="overline !m-[25px_0_0] text-[var(--primary)] !text-[11px] font-extrabold !leading-[1.65] tracking-[.15em] uppercase no-underline">{overline}</span>
                <h3 className="!m-[9px_0_8px] text-[var(--ink)] !text-[19px] !font-extrabold !leading-[1.25] tracking-normal">{title}</h3>
                <p className="!m-0 !text-[var(--muted)] !text-[14px] !leading-[1.65]">{description}</p>
                <span className="text-link inline-flex items-center gap-[7px] mt-auto pt-5 text-[var(--primary)] text-[12px] font-extrabold leading-none">Explore service <ArrowUpRight width={18} height={18} aria-hidden="true" /></span>
              </TemplateLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 alt" id="consultant">
        <div className="section-inner mx-auto w-[var(--container)] consultant-layout grid grid-cols-[1.22fr_.78fr] max-[880px]:grid-cols-1 items-stretch gap-7">
          <article className="consultant-panel relative min-h-[340px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg)] p-[38px] max-[620px]:p-[25px] shadow-[var(--shadow-soft)] before:absolute before:left-0 before:top-9 before:h-[58px] before:w-[5px] before:rounded-[0_5px_5px_0] before:bg-[var(--primary)] before:content-[''] reveal">
            <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-[''] [text-shadow:0_1px_8px_color-mix(in_srgb,var(--cmg-template-deep-surface)_28%,transparent)]">Prepare for your appointment</p>
            <h2 className="!text-[34px] !leading-none">What to bring to your consultation</h2>
            <p className="role !m-0 !mt-3 !mb-7 text-[var(--muted)] !text-[16px] !leading-[1.65]">Start with your goal and have the relevant records ready.</p>
            <ul className="expertise !m-0 grid grid-cols-2 gap-[10px] max-[620px]:grid-cols-1 !p-0 list-none">
              {["Passport and current immigration status", "Permit expiry dates and response deadlines", "Work and education history", "Language tests and education assessments", "Relevant family or employer details", "Previous applications and decision letters"].map((item) => <li className="flex items-start gap-[9px] rounded-[13px] p-3 text-[var(--muted)] text-[13px] bg-[color-mix(in_srgb,var(--primary)_5%,var(--surface))]" key={item}><CheckCircle2 className="mt-0.5 flex-none text-[var(--primary)]" width={17} height={17} aria-hidden="true" />{item}</li>)}
            </ul>
          </article>
          <aside className="quick-panel relative min-h-[340px] rounded-[var(--radius)] border border-[var(--border)] bg-[linear-gradient(145deg,var(--accent),var(--cmg-dark-secondary))] text-[var(--template-on-primary)] p-[38px] max-[620px]:p-[25px] reveal">
            <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 whitespace-nowrap text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">In Brampton or online</p>
            <h3 className="!m-0 text-[var(--template-on-primary)] !text-[26px] font-semibold !leading-[1.15] tracking-normal">Plan your first appointment</h3>
            <p className="!m-0 !mt-[10px] !text-[color-mix(in_srgb,var(--template-on-primary)_77%,transparent)] !text-[16px] !leading-[1.65]">Meet by appointment at the Brampton office or request an online consultation.</p>
            <div className="quick-links grid gap-[11px] mt-6">
              {[["Request a consultation", site.ctas.primary.href], ["See Brampton office details", "/locations/brampton"]].map(([label, path]) => <TemplateLink key={label} path={path} className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--template-on-primary)_18%,transparent)] pb-[9px] text-[color-mix(in_srgb,var(--template-on-primary)_86%,transparent)] text-[13px] font-bold leading-[1.65]">{label}<ArrowUpRight width={17} height={17} aria-hidden="true" /></TemplateLink>)}
            </div>
          </aside>
        </div>
      </section>

      <section className="section relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 alt" id="brampton-office">
        <div className="section-inner mx-auto w-[var(--container)] guide-layout grid grid-cols-[.82fr_1.18fr] max-[880px]:grid-cols-1 items-stretch gap-[46px]">
        <div className="guide-image group relative min-h-[610px] max-[880px]:!min-h-[400px] max-[620px]:!min-h-[350px] overflow-hidden border-0 rounded-[var(--radius)] shadow-[var(--shadow-soft)] after:absolute after:z-[2] after:right-6 after:bottom-6 after:left-6 after:p-[18px_20px] after:rounded-2xl after:bg-[color-mix(in_srgb,var(--cmg-template-deep-surface)_67%,transparent)] after:content-['Brampton_office_building'] after:backdrop-blur-[12px] after:text-[var(--template-on-primary)] after:text-[20px] after:leading-[1.2] after:pointer-events-none reveal"><Image className="object-cover transition-transform duration-[800ms] ease-in-out group-hover:scale-[1.04]" src="/images/locations/brampton/building-exterior.webp" alt="Exterior of the building at 2250 Bovaird Drive East in Brampton" fill unoptimized style={{ objectPosition: "center 63%" }} /></div>
          <div className="guide-copy">
            <SectionHeading eyebrow="Visit us or explore online" title="Brampton office and immigration resources" lead={`Visit by appointment at ${site.address.line1}, Brampton. We also offer online consultations across Canada and worldwide.`} />
            <ol className="guide-list block m-0 p-0 list-none border-t border-[var(--border)]">
              {GUIDE_ITEMS.map(([title, description, path], index) => <li key={title} className="reveal grid grid-cols-[46px_1fr_24px] items-center gap-4 border-b border-[var(--border)] py-[18px]" style={{ "--delay": `${index * 45}ms` }}><span className="text-[var(--primary)] text-[11px] font-extrabold leading-none">0{index + 1}</span><div><strong className="text-[var(--ink)] text-[15px] font-bold leading-normal">{title}</strong><p className="!m-[3px_0_0] !text-[var(--muted)] !text-[13px] !leading-[1.65]">{description}</p></div><TemplateLink path={path} className="text-[var(--primary)]" aria-label={`Open ${title}`}><ArrowUpRight width={18} height={18} aria-hidden="true" /></TemplateLink></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="section relative z-[1] bg-[var(--secondary)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 dark">
        <div className="section-inner mx-auto w-[var(--container)] eligibility-layout grid grid-cols-[1fr_.92fr] max-[880px]:grid-cols-1 items-center gap-[60px]">
          <div className="eligibility-copy reveal">
            <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">Free immigration assessment</p>
            <h2 className="max-w-[690px] !text-[clamp(32px,1.8rem+2.4vw,50px)] max-[880px]:!text-[clamp(30px,5.2vw,40px)] max-[620px]:!text-[clamp(29px,8.6vw,35px)] !leading-[1.02]">See which Canadian pathways may be worth exploring</h2>
            <p className="!mt-5 !max-w-[570px] !text-[15px] !leading-[1.8]">Answer questions about your goal, current status and timeline to identify possible routes and what to verify next. The assessment is a starting point, not an official eligibility decision.</p>
            <div className="feature-list grid grid-cols-2 gap-3 mt-7 max-[620px]:grid-cols-1">
              {[["Express Entry", "Review program eligibility and CRS factors."], ["Provincial programs", "Compare streams that may suit your profile."], ["Work and study", "Check permit options and conditions."], ["Family and visits", "Review the route and evidence required."]].map(([title, description]) => <div className="feature block p-[17px] border border-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)] rounded-[15px] bg-[color-mix(in_srgb,var(--template-on-primary)_6%,transparent)]" key={title}><strong className="block !text-[13px] !leading-[1.65]">{title}</strong><small className="!text-[11px] !leading-[1.65] text-[color-mix(in_srgb,var(--template-on-primary)_62%,transparent)]">{description}</small></div>)}
            </div>
            <TemplateLink path={site.ctas.assessment.href} className="btn btn-primary mt-7 w-fit">Start the free assessment <ArrowUpRight width="18" height="18" aria-hidden="true" /></TemplateLink>
          </div>
          <article className="eligibility-card min-h-0 border border-[var(--border)] bg-[var(--surface)] p-[30px] rounded-[26px] shadow-[0_30px_80px_color-mix(in_srgb,var(--cmg-template-deep-surface)_22%,transparent)] reveal">
            <div className="card-top flex items-center justify-between gap-5">
              <div>
                <span className="text-[var(--muted)] text-[11px] font-extrabold uppercase tracking-[.13em]">Assessment preview</span>
                <h3 className="text-[var(--ink)] !m-[5px_0_0] !text-[26px] font-semibold leading-[1.05] tracking-normal">Topics to review</h3>
              </div>
              <div className="grid h-[88px] w-[88px] flex-none place-items-center rounded-full border border-[color-mix(in_srgb,var(--primary)_25%,var(--border))] bg-[color-mix(in_srgb,var(--primary)_8%,var(--surface))]">
                <Search className="text-[var(--primary)]" width={28} height={28} aria-hidden="true" />
              </div>
            </div>
            <div className="snapshot grid gap-[11px] mt-[25px]">
              {[["Express Entry", "Check eligibility", BadgeCheck], ["Provincial streams", "Compare", Map], ["Work permit options", "Review", BriefcaseBusiness], ["Study and family routes", "Explore", GraduationCap]].map(([label, status, Icon]) => <div className="flex items-center gap-3 p-[13px] border border-[var(--border)] rounded-[13px] text-[var(--muted)] text-[12px]" key={label}><Icon className="text-[var(--primary)]" width={20} height={20} aria-hidden="true" />{label}<span className="ml-auto text-[var(--primary)] text-[11px] font-extrabold">{status}</span></div>)}
            </div>
            <p className="!mb-0 !mt-4 !text-[12px] !leading-[1.6] !text-[var(--muted)]">The results depend on the information you provide and must be checked against current official instructions.</p>
          </article>
        </div>
      </section>

      <section className="section relative z-[1] bg-[var(--secondary)] py-[104px] max-[620px]:py-[75px] dark" id="refusals">
        <div className="section-inner mx-auto w-[var(--container)] refusal-layout grid !grid-cols-[.54fr_1fr] max-[880px]:!grid-cols-1 items-center gap-[55px] max-[880px]:gap-8"><div className="refusal-copy reveal"><p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">When an application is refused</p><h2 className="max-w-[690px] !text-[clamp(32px,1.8rem+2.4vw,50px)] max-[880px]:!text-[clamp(30px,5.2vw,40px)] max-[620px]:!text-[clamp(29px,8.6vw,35px)] !leading-[1.02]">Understand the refusal and review possible next steps</h2><p className="!mt-5 !max-w-[570px] !text-[15px] !leading-[1.8]">Bring the decision letter and the documents you submitted so we can review the reasons, deadlines and possible next steps. We refer Federal Court judicial review matters to immigration lawyers.</p><div className="quote mt-7 border-l-0 border-t p-[20px_0_0] text-[24px] font-semibold italic leading-[1.25]"><TemplateLink path="/blog/restore-status-canada-worker-student" className="underline underline-offset-4">Read the guide to restoring status</TemplateLink></div></div><div className="refusal-grid grid grid-cols-2 max-[620px]:!grid-cols-1 gap-[15px]">{[["Visitor visa refusals", "Review the refusal reasons, travel plans, funding and supporting records.", MapPin], ["Study permit refusals", "Check the study plan, funding evidence and how the program fits your history.", BookOpenCheck], ["Sponsorship refusals", "Review the relationship evidence and eligibility requirements raised in the decision.", HeartHandshake], ["Procedural fairness letters", "Identify the concerns and deadline, then organize a response to each point.", Timer]].map(([title, description, Icon], index) => <article className="refusal-card min-h-0 p-6 rounded-[18px] reveal bg-[color-mix(in_srgb,var(--template-on-primary)_7%,transparent)] border-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)]" key={title} style={{ "--delay": `${index * 60}ms` }}><IconBox icon={Icon} /><h3 className="!m-[9px_0_8px] !text-[19px] text-[var(--ink)] !font-extrabold !leading-[1.25] tracking-normal">{title}</h3><p className="!m-0 !text-[14px] !leading-[1.65]">{description}</p></article>)}</div></div>
      </section>

      {/* Client Success Gallery — temporarily disabled. Restore with: <LiveSuccessVideos /> */}
      <LatestBlogsCarousel />

      <section className="section relative z-[1] bg-[var(--secondary)] py-[104px] max-[880px]:py-[76px] max-[620px]:py-16 dark" id="employers"><div className="section-inner mx-auto w-[var(--container)] employer-layout grid grid-cols-[.82fr_1.18fr] max-[880px]:grid-cols-1 items-start gap-[54px]"><div className="employer-copy reveal"><p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">For employers hiring in Canada</p><h2 className="max-w-[690px] !text-[clamp(32px,1.8rem+2.4vw,50px)] max-[880px]:!text-[clamp(30px,5.2vw,40px)] max-[620px]:!text-[clamp(29px,8.6vw,35px)] !leading-[1.02]">Canadian immigration support for employers</h2><p className="!mt-5 !max-w-[570px] !text-[15px] !leading-[1.8]">We help employers review LMIA requirements, the Global Talent Stream, ESDC compliance and relevant provincial programs. Recommendations depend on the role, workplace, evidence and current program rules.</p><TemplateLink path="/work-and-study/lmia-and-employer-services-overview" className="btn btn-primary mt-7 w-fit">Explore employer services <ArrowUpRight width={18} height={18} aria-hidden="true" /></TemplateLink></div><div className="employer-grid grid grid-cols-2 max-[620px]:grid-cols-1 gap-[15px]">{[["High- and low-wage LMIA", "Prepare the job details, recruitment record and supporting documents for the applicable LMIA stream.", BadgeDollarSign], ["Global Talent Stream", "Review whether an eligible technology role may fit the Global Talent Stream and its requirements.", Zap], ["Agricultural LMIA", "Organize seasonal or year-round agricultural hiring evidence for the relevant LMIA stream.", Wheat], ["ESDC compliance", "Review employer obligations and prepare records for possible Temporary Foreign Worker Program inspections.", ShieldCheck]].map(([title, description, Icon], index) => <article className="employer-card min-h-0 p-6 rounded-[18px] reveal bg-[color-mix(in_srgb,var(--template-on-primary)_7%,transparent)] border-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)]" key={title} style={{ "--delay": `${index * 60}ms` }}><IconBox icon={Icon} /><h3 className="!m-[9px_0_8px] !text-[19px] text-[var(--ink)] !font-extrabold !leading-[1.25] tracking-normal">{title}</h3><p className="!m-0 !text-[14px] !leading-[1.65]">{description}</p></article>)}</div></div></section>

      <section className="section relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[880px]:py-[76px] max-[620px]:py-16 alt"><div className="section-inner mx-auto w-[var(--container)]"><SectionHeading eyebrow="How it works" title="From consultation to next steps" lead="Discuss your situation with a licensed consultant and understand the proposed work before deciding whether to proceed." /><div className="process-grid relative grid grid-cols-4 max-[880px]:grid-cols-2 max-[880px]:gap-[18px] max-[620px]:grid-cols-1 gap-0 mt-[42px]">{CONSULTATION_STEPS.map(([title, description], index) => <article className="process-step max-[880px]:[&:nth-child(2)]:after:hidden max-[620px]:after:hidden relative z-[1] border-t border-t-[var(--border)] px-6 py-7 reveal before:absolute before:left-0 before:top-[-6px] before:size-[11px] before:rounded-full before:bg-[var(--primary)] before:content-[''] before:shadow-[0_0_0_7px_color-mix(in_srgb,var(--primary)_13%,transparent)] after:absolute after:top-[-1px] after:right-0 after:left-[11px] after:h-px after:bg-[linear-gradient(90deg,var(--primary),var(--border))] after:content-['']" key={title}><span className="block w-auto h-auto m-0 border-0 rounded-none bg-transparent text-[var(--primary)] font-extrabold text-[11px] leading-none">0{index + 1}</span><h3 className="!m-[10px_0_6px] max-[620px]:!text-[20px] text-[var(--ink)] !text-[19px] !font-extrabold !leading-[1.25] tracking-normal">{title}</h3><p className="!m-0 !text-[13px] !leading-[1.65]">{description}</p></article>)}</div></div></section>

      {/* The payment and document-handling section follows the process section
          shown above, before visitors reach the tools and final CTA. */}
      <PaymentTrustSection />

      <section className="section relative z-[1] py-[104px] max-[880px]:py-[76px] max-[620px]:py-16" id="tools"><div className="section-inner mx-auto w-[var(--container)]"><SectionHeading eyebrow="Free tools for the next decision" title="Use free tools to plan your next step" lead="Use an estimate or checklist to organize your questions, then verify important details against the current official instructions." /><div className="tool-grid grid grid-cols-1 gap-[10px]">{[["CRS Calculator", "Estimate your Express Entry CRS score from the information you enter.", "/tools/crs-calculator-canada", Calculator], ["FSW 67-point calculator", "Check your Federal Skilled Worker selection points.", "/tools/fsw-67-point-calculator", Calculator], ["Language score converter", "Compare approved language test results with their Canadian benchmarks.", "/tools/clb-calculator", GraduationCap], ["PNP Eligibility", "Find provincial streams to research; confirm each stream’s current rules.", "/tools/pnp-eligibility-canada", Map], ["NOC Finder", "Search all 516 NOC 2021 unit groups, then verify actual duties in the official occupation profile.", "/tools/noc-finder-canada", Search], ["Document Checklist", "Organize the documents requested for the pathway you are considering.", "/tools/document-checklist-canada", ListChecks], ["Free Assessment", "Share your goal, status and timeline to identify questions for further review.", "/assessment/free-canada-immigration-assessment", FileCheck2]].map(([title, description, path, Icon], index) => <TemplateLink path={path} key={title} className="homepage-tool-card group grid grid-cols-[44px_48px_1fr_24px] items-center gap-[15px] rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-[16px_18px] transition-[transform,border-color,background] duration-[300ms] ease-[ease] hover:translate-x-[5px] hover:border-[var(--primary)] reveal" style={{ "--delay": `${index * 45}ms` }}><span className="tool-index text-[var(--muted)] text-[11px] font-extrabold leading-none">0{index + 1}</span><IconBox icon={Icon} /><span className="grid gap-1"><strong className="text-[13px] transition-[color] duration-[200ms] ease-[ease] group-hover:text-[var(--primary)]">{title}</strong><small className="text-[var(--muted)] text-[11px]">{description}</small></span><ArrowUpRight className="text-[var(--muted)] transition-[color] duration-[200ms] ease-[ease] group-hover:text-[var(--primary)]" width={18} height={18} aria-hidden="true" /></TemplateLink>)}</div></div></section>

      <section className="cta-section bg-[linear-gradient(125deg,var(--primary),color-mix(in_srgb,var(--primary)_38%,var(--cmg-dark-secondary)))] text-[var(--template-on-primary)] py-[72px] max-[620px]:!py-[12px_0_75px]" id="consultation"><div className="cta-shell flex items-center justify-between w-[var(--container)] gap-10 mx-auto p-0 rounded-none bg-transparent max-[620px]:!flex-col max-[620px]:!items-stretch max-[620px]:!gap-6 max-[620px]:!p-[31px_25px]"><div className="reveal"><h2 className="!text-[clamp(30px,1.8rem+2.2vw,46px)] max-[880px]:!text-[clamp(30px,5.2vw,40px)] max-[620px]:!text-[clamp(29px,8.6vw,35px)] !leading-none !text-[var(--template-on-primary)]">Talk to a licensed immigration consultant</h2><p className="!mt-[12px] max-w-[650px] !text-[16px] !text-[color-mix(in_srgb,var(--template-on-primary)_80%,transparent)]">Meet with Pankaj Khanna, RCIC, in Brampton or online to discuss your situation and possible next steps.</p></div><TemplateLink path={site.ctas.primary.href} className="btn reveal !flex-none !px-6 !py-[17px] max-[620px]:!w-full bg-[var(--template-on-primary)] text-[var(--cmg-dark-secondary)] hover:bg-[var(--cmg-dark-secondary)] hover:text-[var(--template-on-primary)]">Book a Consultation <ArrowUpRight width="19" height="19" aria-hidden="true" /></TemplateLink></div></section>

      <FaqSection
        eyebrow="Immigration guidance in Brampton"
        title="Common questions about immigration consultants in Brampton"
        description="Answers about CICC licensing, services, fees and consultations in Brampton or online across Canada and worldwide."
        faqs={getPageFaqs(page)}
      />
    </div>
  );
}
