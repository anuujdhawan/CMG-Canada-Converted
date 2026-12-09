"use client";

import { useEffect, useState } from "react";
// import ExpressEntryDrawCard from "./ExpressEntryDrawCard";
import HeroProofCard from "./HeroProofCard";
import HeroPankajPhotoCard from "./HeroPankajPhotoCard";
// import PnpDrawCard from "./PnpDrawCard";
import { site } from "@/config/site";

const AUTOPLAY_MS = 12000;

export default function HeroProofCardCarouselClient({ ariaLabel = "Commonwealth Migration Group highlights", initialCardIndex = 0, pagePath = "/", showPortrait = true }) {
  // Draw cards are temporarily hidden from the carousel:
  // const showExpressEntry = pagePath === "/" || pagePath === "/immigration-draws" || /express-entry/.test(pagePath);
  // const isOinpGuide = pagePath === "/immigrate/ontario-pnp-oinp";
  // const showPnp = !isOinpGuide && (pagePath === "/" || pagePath === "/pnp-draws" || /pnp|provincial-nominee/.test(pagePath));
  const cards = [
    { Component: HeroProofCard, label: "Track record" },
    ...(showPortrait ? [{ Component: HeroPankajPhotoCard, label: `${site.rcic.consultant.nameWithCredential} portrait` }] : []),
    // ...(showExpressEntry ? [{ Component: ExpressEntryDrawCard, label: "Latest Express Entry draw" }] : []),
    // ...(showPnp ? [{ Component: PnpDrawCard, label: "PNP highlights" }] : []),
  ];
  const slideCount = cards.length;
  const [selectedIndex, setSelectedIndex] = useState(() => Math.max(0, Math.min(initialCardIndex, slideCount - 1)));
  const activeIndex = Math.min(selectedIndex, slideCount - 1);

  useEffect(() => {
    // Autoplay every viewport, while honoring the visitor's motion preference.
    if (slideCount < 2 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSelectedIndex((current) => (current + 1) % slideCount);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [slideCount]);

  return (
    <div
      className="hero-proof-card-carousel relative min-h-[560px] w-full max-[880px]:min-h-0"
      role="region"
      aria-roledescription={slideCount > 1 ? "carousel" : undefined}
      aria-label={ariaLabel}
    >
      <div className="absolute inset-0 max-[880px]:static max-[880px]:grid" aria-live="polite">
        {cards.map(({ Component: Card, label }, index) => (
          <div
            className={`absolute inset-0 max-[880px]:static max-[880px]:[grid-area:1/1] transition-transform duration-[850ms] ease-[cubic-bezier(.2,.8,.2,1)] ${index === activeIndex ? "z-[1] translate-x-0 opacity-100" : "pointer-events-none translate-x-3 opacity-0"}`}
            inert={index !== activeIndex}
            key={label}
          >
            <Card
              {...(Card === HeroProofCard ? { pagePath } : {})}
              active={index === activeIndex}
            />
          </div>
        ))}
      </div>
      {slideCount > 1 && (
        <div className="absolute right-0 bottom-[-27px] z-[2] flex items-center gap-2 max-[880px]:static max-[880px]:justify-end max-[880px]:pt-3" aria-label="Choose hero card">
          {cards.map(({ label }, index) => (
            <button
              type="button"
              key={label}
              aria-label={`Show ${label}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setSelectedIndex(index)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full p-0"
            >
              <span
                aria-hidden="true"
                className={`block rounded-full transition-[width,background] duration-300 ${index === activeIndex ? "h-2 w-7 bg-[var(--cmg-template-primary-bright)]" : "h-2 w-2 bg-[color-mix(in_srgb,var(--template-on-primary)_50%,transparent)] hover:bg-[var(--template-on-primary)]"}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
