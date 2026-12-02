import Link from "next/link";
import { Activity, ArrowUpRight, Check, ExternalLink, MapPin, ShieldCheck, UsersRound } from "lucide-react";
import HeroCardShell from "./HeroCardShell";

const PNP_PAGE_PATH = "/pnp-draws";

export default function PnpDrawCard({ initialDraws: draws = [] }) {
  const hasDraws = draws.length > 0;
  const representedPrograms = new Set(draws.map((draw) => draw.province)).size;
  const invitationTotal = draws.reduce((total, draw) => total + draw.invitationCount, 0);
  const quickReadStats = [
    { value: draws.length, label: "rounds", Icon: Activity },
    { value: representedPrograms, label: "programs", Icon: MapPin },
    { value: invitationTotal.toLocaleString("en-CA"), label: "invites", Icon: UsersRound },
  ];

  return (
    <HeroCardShell ariaLabel="Canadian PNP draw highlights" fillMobileHeight className="hero-draw-card hero-pnp-draw-card -translate-y-[50%] max-[880px]:!translate-y-0">
      <div className="hero-pnp-draw-card__eyebrows">
        <span className="hero-pnp-draw-card__eyebrow">
          <ShieldCheck className="text-[var(--cmg-template-primary-bright)]" width={15} height={15} aria-hidden="true" /> Official PNP data
        </span>
        {hasDraws && (
          <span className="hero-pnp-draw-card__status"><Check width={12} height={12} aria-hidden="true" /> Published rounds</span>
        )}
      </div>

      <h2 className="hero-pnp-draw-card__title !mt-4 !max-w-none !text-[clamp(25px,2.2vw,31px)] !leading-[1.15] !tracking-[-0.028em] text-[var(--template-on-primary)] [text-wrap:balance] after:block after:mt-3 after:h-0.5 after:w-9 after:rounded-full after:bg-[linear-gradient(90deg,var(--primary),transparent)] after:content-[''] after:opacity-[.95]">PNP draw highlights</h2>
      <p className="!mt-3 !max-w-none !text-[13px] !leading-[1.65] !tracking-[-0.01em] text-[color-mix(in_srgb,var(--template-on-primary)_74%,transparent)]">Compare published provincial invitation rounds.</p>

      <div className="hero-pnp-draw-card__feed mt-4" aria-live="polite">
        {!hasDraws ? (
          <div className="flex items-start gap-3 text-[13px] leading-[1.55] text-[color-mix(in_srgb,var(--template-on-primary)_76%,transparent)]">
            <ExternalLink className="mt-0.5 flex-none text-[var(--cmg-template-primary-bright)]" width={16} height={16} aria-hidden="true" />
            <span>PNP highlights are temporarily unavailable. <a className="font-bold text-[var(--template-on-primary)] underline underline-offset-4" href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html" target="_blank" rel="noopener noreferrer">Check official sources</a>.</span>
          </div>
        ) : (
          <div className="hero-pnp-draw-card__rows">
            {draws.map((draw) => (
              <div className="hero-pnp-draw-card__row" key={draw.id}>
                <div className="hero-pnp-draw-card__row-marker">
                <span className="hero-pnp-draw-card__province">{draw.abbreviation}</span>
                </div>
                <div className="min-w-0">
                  <p className="hero-pnp-draw-card__stream m-0 truncate">{draw.stream}</p>
                  <p className="hero-pnp-draw-card__date m-0 mt-1"><a className="underline underline-offset-2" href={draw.sourceUrl} aria-label={`Official source for ${draw.stream}, ${draw.date}`} target="_blank" rel="noopener noreferrer">{draw.date}</a></p>
                </div>
                <div className="hero-pnp-draw-card__signal">
                  <p className="hero-pnp-draw-card__signal-label m-0">{draw.signal}</p>
                  <p className="hero-pnp-draw-card__invites m-0 mt-1 whitespace-nowrap">{draw.invitationCount.toLocaleString("en-CA")} invited</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {hasDraws && (
        <section className="hero-pnp-draw-card__quick-read mt-5" aria-label="PNP activity quick read">
          <div className="hero-pnp-draw-card__quick-header">
            <div>
              <p className="hero-pnp-draw-card__quick-kicker m-0">Quick read</p>
              <h3 className="hero-pnp-draw-card__quick-title m-0 mt-1">Activity snapshot</h3>
            </div>
            <span className="hero-pnp-draw-card__snapshot">Shown rounds</span>
          </div>

          <div className="hero-pnp-draw-card__stats mt-3">
            {quickReadStats.map((stat) => (
              <div className="hero-pnp-draw-card__stat" key={stat.label}>
                <stat.Icon className="hero-pnp-draw-card__stat-icon" width={14} height={14} aria-hidden="true" />
                <p className="hero-pnp-draw-card__stat-value m-0">{stat.value}</p>
                <p className="hero-pnp-draw-card__stat-label m-0 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <p className="hero-pnp-draw-card__note m-0 mt-3"><span>Planning note</span> Each province sets its own selection criteria.</p>
        </section>
      )}

      <div className="hero-pnp-draw-card__footer mt-auto">
        <span className="hero-pnp-draw-card__footer-status"><span aria-hidden="true" /> Official provincial rounds</span>
        <Link href={PNP_PAGE_PATH} className="hero-draw-card__cta">
          <span>Compare PNP draws</span>
          <span className="hero-draw-card__cta-icon" aria-hidden="true"><ArrowUpRight width={15} height={15} /></span>
        </Link>
      </div>
    </HeroCardShell>
  );
}
