import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { currentPagePath } from "@/config/pageRoutes";
import HomeSectionHeading from "./HomeSectionHeading";

const href = (path) => currentPagePath(path);

/**
 * "What you get" — the differentiation band.
 *
 * Deliberately text-only: every claim here is a promise about how the file is
 * handled, so a wall of icons would dilute it. The numbered rail gives the eye
 * something to follow and lets the red accent animate in on scroll.
 */
export default function HomepageBenefits() {
  const consultant = site.rcic.consultant.nameWithCredential;
  const licence = site.rcic.number;

  const BENEFITS = [
    {
      title: "A written strategy report on day one",
      body: "The day you sign, you receive your recommended pathway, backup options, document checklist and timeline in writing.",
    },
    {
      title: "A licensed RCIC on every file",
      body: `${consultant} (${licence}) reviews, signs and submits every application.`,
    },
    {
      title: "Track your file online",
      body: "Upload documents to your secure client portal, see what is accepted or needs correction, and follow each stage of your file.",
    },
    {
      title: "Secure e-signing and payments",
      body: "Sign your agreement online and pay securely, with instalments on many services.",
    },
    {
      title: "Published fees",
      body: "Our maximum professional fees are listed on this page. Government fees are shown separately before you sign.",
    },
    {
      title: "Advice in your language",
      body: "English, Punjabi, Hindi, Gujarati, Marathi, French and Arabic.",
    },
  ];

  return (
    <section
      className="section relative z-[1] overflow-hidden bg-[var(--secondary)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 dark"
      id="what-you-get"
      aria-labelledby="what-you-get-title"
    >
      {/* Slow red light field — the band's only decoration. Keeps the dark
          surface from reading as a flat slab in either theme. */}
      <div className="cmg-red-field pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      <div className="section-inner relative z-[1] mx-auto w-[var(--container)]">
        <HomeSectionHeading
          eyebrow="How we work"
          title="What you get with Commonwealth Migration"
          lead="Every file is planned in writing before an application is filed, and every application is reviewed and submitted by a licensed RCIC."
          className="pathways-section-head"
          titleClassName="!max-w-[720px]"
        />

        <ol className="cmg-benefit-grid m-0 grid list-none grid-cols-3 gap-x-[34px] gap-y-[30px] p-0 max-[1120px]:grid-cols-2 max-[620px]:grid-cols-1">
          {BENEFITS.map((benefit, index) => (
            <li
              key={benefit.title}
              className="cmg-benefit reveal"
              style={{ "--delay": `${index * 55}ms` }}
            >
              <span className="cmg-benefit__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="cmg-benefit__title">{benefit.title}</h3>
              <p className="cmg-benefit__body">{benefit.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-[42px] flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border)] pt-[26px] reveal">
          <p className="!m-0 !text-[14px] !leading-[1.65] !text-[var(--muted)]">
            Fees, instalments and the scope of work are confirmed in writing before you pay anything.
          </p>
          <Link
            href={href("/contact/book-immigration-consultation-canada")}
            className="cmg-inline-link cmg-inline-link--strong ml-auto inline-flex items-center gap-[7px] text-[13px] font-extrabold"
          >
            <span>Book a consultation</span>
            <ArrowUpRight width={17} height={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
