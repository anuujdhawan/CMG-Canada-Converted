/**
 * Shared section heading for the homepage template.
 *
 * The two-column head (title left, lead right) is the visual rhythm every
 * homepage band uses, so it lives in one place rather than being re-declared
 * per section. `className` is forwarded to the <header> so callers can still
 * switch the eyebrow/title treatment for the dark "pathways" band.
 */
export default function HomeSectionHeading({
  eyebrow,
  title,
  lead,
  className = "",
  titleClassName = "",
  titleId,
}) {
  const isDarkBand = className.includes("pathways-section-head");
  return (
    <header className={`section-head grid grid-cols-[.72fr_.42fr] max-[880px]:grid-cols-1 items-end gap-[50px] max-[880px]:gap-[17px] mb-[42px] reveal ${className}`.trim()}>
      <div>
        {eyebrow && (
          <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">
            {eyebrow}
          </p>
        )}
        <h2
          id={titleId}
          className={`max-w-[760px] ${isDarkBand ? "!text-[var(--template-on-primary)] !text-[clamp(34px,1.9rem+3.2vw,56px)] !leading-[1.04] [text-shadow:0_2px_18px_color-mix(in_srgb,var(--cmg-template-deep-surface)_36%,transparent)] max-[880px]:!text-[clamp(32px,5.2vw,40px)] max-[620px]:!text-[clamp(31px,8.6vw,36px)]" : ""} ${titleClassName}`.trim()}
        >
          {title}
        </h2>
      </div>
      {lead && <p className="!text-[16px] !leading-[1.65]">{lead}</p>}
    </header>
  );
}
