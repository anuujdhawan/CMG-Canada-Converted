"use client";

import Link from "next/link";
import { ArrowUpRight, Check, ExternalLink, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EXPRESS_ENTRY_ROUNDS_URL } from "@/lib/expressEntryDraws";
import HeroCardShell from "./HeroCardShell";

const DRAW_PAGE_PATH = "/immigration-draws";

const CATEGORY_DEFINITIONS = [
  {
    label: "Express Entry (general)",
    matches: (draw) => /^general$/i.test(draw.name),
  },
  {
    label: "Category-based (French)",
    matches: (draw) => /french/i.test(draw.name),
  },
  {
    label: "Provincial nominee (PNP)",
    matches: (draw) => /provincial nominee/i.test(draw.name),
  },
];

function latestByCategory(draws) {
  return CATEGORY_DEFINITIONS
    .map((category) => ({ ...category, draw: draws.find(category.matches) }))
    .filter((category) => category.draw);
}

function isPublishedDraw(draw) {
  const invitations = String(draw?.invitations ?? "").trim();
  return /^\d+$/.test(draw?.number) && Number(draw.number) > 0 && draw.name
    && /^\d{4}-\d{2}-\d{2}$/.test(draw.date) && Number.isFinite(Date.parse(draw.date))
    && /^\d+$/.test(draw.crs) && Number(draw.crs) > 0
    && /^\d+(?:,\d{3})*$/.test(invitations) && Number(invitations.replaceAll(",", "")) > 0;
}

function shortDate(date) {
  return new Date(date).toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

function DrawCardLoading() {
  return (
    <div className="grid gap-3" aria-label="Loading the latest Express Entry draw" role="status">
      <div className="h-4 w-32 animate-pulse rounded-full bg-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)]" />
      <div className="h-7 w-4/5 animate-pulse rounded-lg bg-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)]" />
      <div className="h-4 w-3/5 animate-pulse rounded-lg bg-[color-mix(in_srgb,var(--template-on-primary)_10%,transparent)]" />
      <div className="mt-4 grid gap-3 border-y border-[color-mix(in_srgb,var(--template-on-primary)_15%,transparent)] py-5">
        <div className="h-5 w-full animate-pulse rounded-lg bg-[color-mix(in_srgb,var(--template-on-primary)_11%,transparent)]" />
        <div className="h-5 w-4/5 animate-pulse rounded-lg bg-[color-mix(in_srgb,var(--template-on-primary)_11%,transparent)]" />
      </div>
    </div>
  );
}

export default function ExpressEntryDrawCard({ active = true }) {
  const [draw, setDraw] = useState(null);
  const [categoryDraws, setCategoryDraws] = useState([]);
  const [error, setError] = useState(false);
  const requestStartedRef = useRef(false);

  useEffect(() => {
    // The inactive card is still mounted for the desktop cross-fade. Avoid
    // starting its live request on mobile until the visitor selects it.
    if (!active && window.matchMedia?.("(max-width: 880px)").matches) {
      return undefined;
    }
    if (requestStartedRef.current) return undefined;
    requestStartedRef.current = true;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12_000);

    fetch("/api/express-entry-draws", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Draw feed unavailable");
        return response.json();
      })
      .then((payload) => {
        const draws = Array.isArray(payload?.draws) ? payload.draws.filter(isPublishedDraw) : [];
        if (draws.length === 0) throw new Error("Draw feed returned no records");
        setDraw(draws[0]);
        setCategoryDraws(latestByCategory(draws));
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => window.clearTimeout(timeoutId));

    // The request intentionally continues when the carousel changes slides.
    // Cancelling it on each active-state change could strand this card in its
    // loading state because requestStartedRef prevents a second request.
    return undefined;
  }, [active]);

  const cutoff = draw?.cutoff?.trim().replace(/ at .*/, "");
  const eligiblePrograms = draw?.eligiblePrograms?.trim();

  return (
    <HeroCardShell ariaLabel="Latest official Express Entry draw" fillMobileHeight className="hero-draw-card -translate-y-[50%] max-[880px]:!translate-y-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-[7px] rounded-full border border-[color-mix(in_srgb,var(--template-on-primary)_13%,transparent)] bg-[color-mix(in_srgb,var(--template-on-primary)_9%,transparent)] px-[10px] py-[7px] text-[10px] font-extrabold uppercase leading-[1.5] tracking-[.08em] text-[color-mix(in_srgb,var(--template-on-primary)_92%,transparent)] backdrop-blur-[10px]">
          <ShieldCheck className="text-[var(--cmg-template-primary-bright)]" width={15} height={15} aria-hidden="true" /> Official IRCC data
        </span>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[color-mix(in_srgb,#65f28d_30%,transparent)] bg-[color-mix(in_srgb,#65f28d_9%,transparent)] px-[10px] py-[7px] text-[10px] font-bold leading-[1.5] tracking-[.08em] text-[color-mix(in_srgb,var(--template-on-primary)_76%,transparent)] uppercase backdrop-blur-[10px]" role="status">
          {draw ? "Published round" : error ? "Feed unavailable" : "Loading rounds"}
        </span>
      </div>

      <h2 className="!mt-4 !max-w-none !text-[clamp(25px,2.2vw,31px)] !leading-[1.15] !tracking-[-0.028em] text-[var(--template-on-primary)] [text-wrap:balance] after:block after:mt-3 after:h-0.5 after:w-9 after:rounded-full after:bg-[linear-gradient(90deg,var(--primary),transparent)] after:content-[''] after:opacity-[.95]">Latest Express Entry draw</h2>
      <p className="!mt-3 !max-w-none !text-[13px] !leading-[1.65] !tracking-[-0.01em] text-[color-mix(in_srgb,var(--template-on-primary)_74%,transparent)]">Federal invitation rounds published by IRCC.</p>

      <div className="mt-4 border-y border-[color-mix(in_srgb,var(--template-on-primary)_15%,transparent)] py-4" aria-live="polite">
        {draw ? (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <div className="min-w-0">
              <p className="!m-0 !text-[12px] !font-bold !leading-[1.35] !tracking-[.08em] !text-[color-mix(in_srgb,var(--template-on-primary)_56%,transparent)] uppercase">Draw #{draw.number}</p>
              <p className="!m-[7px_0_0] !text-[18px] !font-extrabold !leading-[1.2] !tracking-[-.02em] !text-[var(--template-on-primary)]">{draw.name}</p>
              <p className="!m-[5px_0_0] !text-[13px] !leading-[1.4] !text-[color-mix(in_srgb,var(--template-on-primary)_68%,transparent)]"><a className="underline underline-offset-2" href={draw.detailsUrl || EXPRESS_ENTRY_ROUNDS_URL} aria-label={`Official details for Express Entry draw ${draw.number}`} target="_blank" rel="noopener noreferrer">{draw.dateFull || shortDate(draw.date)}</a></p>
            </div>
            <div className="text-right">
              <p className="!m-0 !text-[clamp(36px,3.5vw,48px)] !font-extrabold !leading-none !tracking-[-.05em] !text-[var(--template-on-primary)]">CRS {draw.crs}</p>
              <p className="!m-[7px_0_0] !text-[13px] !font-bold !leading-[1.3] !text-[color-mix(in_srgb,var(--template-on-primary)_74%,transparent)]">{draw.invitations} invited</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-start gap-3 text-[13px] leading-[1.55] text-[color-mix(in_srgb,var(--template-on-primary)_76%,transparent)]">
            <ExternalLink className="mt-0.5 flex-none text-[var(--cmg-template-primary-bright)]" width={16} height={16} aria-hidden="true" />
            <span>Latest draw data is temporarily unavailable. <a className="font-bold text-[var(--template-on-primary)] underline underline-offset-4" href={EXPRESS_ENTRY_ROUNDS_URL} target="_blank" rel="noopener noreferrer">Check Canada.ca</a>.</span>
          </div>
        ) : <DrawCardLoading />}
      </div>

      {draw && (
        <>
          {(cutoff || eligiblePrograms) && (
            <div className="mt-4 grid gap-2.5 text-[12px] leading-[1.45] text-[color-mix(in_srgb,var(--template-on-primary)_72%,transparent)]">
              {cutoff && <div className="flex items-start gap-2.5"><Check className="mt-px flex-none text-[var(--cmg-template-primary-bright)]" width={15} height={15} aria-hidden="true" /><span>Tie-break: {cutoff}</span></div>}
              {eligiblePrograms && <div className="flex items-start gap-2.5"><Check className="mt-px flex-none text-[var(--cmg-template-primary-bright)]" width={15} height={15} aria-hidden="true" /><span>Eligible programs: {eligiblePrograms}</span></div>}
            </div>
          )}

          {categoryDraws.length > 0 && (
            <div className="mt-4 border-t border-[color-mix(in_srgb,var(--template-on-primary)_15%,transparent)] pt-3.5">
              <p className="!m-0 !text-[11px] !font-extrabold !leading-[1.4] !tracking-[.12em] !text-[color-mix(in_srgb,var(--template-on-primary)_66%,transparent)] uppercase">Latest by category</p>
              <div className="mt-2.5 grid gap-2">
                {categoryDraws.map(({ label, draw: categoryDraw }) => (
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3" key={label}>
                    <div className="flex min-w-0 items-start gap-2"><Check className="mt-px flex-none text-[var(--cmg-template-primary-bright)]" width={14} height={14} aria-hidden="true" /><span className="truncate text-[12px] leading-[1.35] text-[color-mix(in_srgb,var(--template-on-primary)_82%,transparent)]">{label}</span></div>
                    <span className="whitespace-nowrap text-right text-[12px] font-bold leading-[1.35] text-[color-mix(in_srgb,var(--template-on-primary)_74%,transparent)]">CRS {categoryDraw.crs} <a className="ml-1 text-[color-mix(in_srgb,var(--template-on-primary)_52%,transparent)] underline underline-offset-2" href={categoryDraw.detailsUrl || EXPRESS_ENTRY_ROUNDS_URL} aria-label={`Official details for Express Entry draw ${categoryDraw.number}`} target="_blank" rel="noopener noreferrer">{shortDate(categoryDraw.date)}</a></span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2 border-t border-[color-mix(in_srgb,var(--template-on-primary)_15%,transparent)] pt-[14px] text-[12px] leading-[1.35] text-[color-mix(in_srgb,var(--template-on-primary)_66%,transparent)] max-[480px]:mt-[10px] max-[480px]:pt-2 max-[480px]:text-[10.5px]">
        <span>Commonwealth Migration Group</span>
        <Link href={DRAW_PAGE_PATH} className="hero-draw-card__cta">
          <span>View all draws</span>
          <span className="hero-draw-card__cta-icon" aria-hidden="true"><ArrowUpRight width={15} height={15} /></span>
        </Link>
      </div>
    </HeroCardShell>
  );
}
