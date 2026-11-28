import Image from "next/image";

const HERO_CARD_CLASS_NAME = "visual-card hero-card-shell flex flex-col absolute isolate overflow-hidden h-[560px] max-h-[560px] min-h-[560px] rounded-[24px] border border-[rgba(255,255,255,.22)] bg-[linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.03)_38%,rgba(164,31,73,.12)_100%),rgba(18,16,28,.24)] text-[var(--template-on-primary)] shadow-[0_18px_44px_rgba(5,4,12,.28),inset_0_1px_0_rgba(255,255,255,.2),inset_0_0_0_1px_rgba(255,255,255,.04)] backdrop-blur-[50px] backdrop-saturate-[1.55] backdrop-contrast-[1.05] max-[880px]:backdrop-blur-[18px] max-[880px]:backdrop-saturate-[1.3] max-[880px]:backdrop-contrast-[1.02] [-webkit-backdrop-filter:blur(50px)_saturate(1.55)_contrast(1.05)] max-[880px]:[-webkit-backdrop-filter:blur(18px)_saturate(1.3)_contrast(1.02)] [transition:transform_420ms_cubic-bezier(.16,1,.3,1),box-shadow_420ms_ease,border-color_420ms_ease] top-1/2 right-0 bottom-auto left-auto w-[86%] max-w-[440px] min-[881px]:hover:!translate-y-[calc(-50%-2px)] max-[880px]:!static max-[880px]:!top-auto max-[880px]:!right-auto max-[880px]:!bottom-auto max-[880px]:!left-auto max-[880px]:!w-full max-[880px]:!max-w-none max-[880px]:!translate-y-0 max-[880px]:!mx-auto max-[880px]:!border-transparent max-[880px]:!shadow-[0_18px_44px_rgba(5,4,12,.28)] max-[880px]:before:!hidden max-[480px]:!max-h-none max-[480px]:!min-h-[440px]";
const HERO_CARD_PADDING_CLASS_NAME = "!p-[22px_24px_20px] max-[880px]:!p-[20px_20px_19px] max-[480px]:!p-[17px_17px_16px]";

export default function HeroCardShell({ ariaLabel, children, className = "", flush = false, fillMobileHeight = false }) {
  const mobileHeightClass = fillMobileHeight ? "max-[480px]:!h-full" : "max-[480px]:!h-auto";

  return (
    <article style={{ "--template-on-primary": "var(--ink)" }} className={`${HERO_CARD_CLASS_NAME} ${mobileHeightClass} ${flush ? "!p-0 max-[880px]:!p-0 max-[480px]:!p-0" : HERO_CARD_PADDING_CLASS_NAME} ${className}`.trim()} aria-label={ariaLabel}>
      <Image
        src="/images/maple-door-watermark.png"
        alt="Commonwealth Migration Group maple doorway logo"
        aria-hidden="true"
        width={512}
        height={512}
        sizes="(max-width: 480px) 92vw, 360px"
        className="hero-card-shell__watermark pointer-events-none absolute left-1/2 top-1/2 z-[-2] h-auto w-[min(360px,92%)] -translate-x-1/2 -translate-y-1/2 select-none object-contain"
      />
      {children}
    </article>
  );
}
