import Link from "next/link";
import { ArrowUpRight, Radio } from "lucide-react";
import { currentPagePath } from "@/config/pageRoutes";
import { getPnpDrawHighlights } from "@/lib/pnpDraws";
import HomeSectionHeading from "./HomeSectionHeading";
import LatestExpressEntryDraws from "./LatestExpressEntryDraws";

const href = (path) => currentPagePath(path);

const ET_FORMAT = new Intl.DateTimeFormat("en-CA", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "America/Toronto",
});

/**
 * Draw desk.
 *
 * Two sources, deliberately kept apart: IRCC publishes Express Entry rounds as
 * a feed (fetched client-side through our proxy), while provincial draws are a
 * source-indexed snapshot we maintain. Each panel links to its own index page so
 * the homepage never has to carry the full history.
 */
export default function HomepageDraws() {
  const pnpHighlights = getPnpDrawHighlights();
  const checkedAt = ET_FORMAT.format(new Date());

  return (
    <section
      className="section relative z-[1] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16"
      id="draws"
      aria-labelledby="draws-title"
    >
      <div className="section-inner mx-auto w-[var(--container)]">
        <HomeSectionHeading
          eyebrow="Invitation rounds"
          title="Latest Express Entry and PNP draws"
          lead="Recent invitation rounds, with links to each draw's details. Source: IRCC and provincial governments."
        />

        <div className="cmg-draw-grid grid grid-cols-2 items-stretch gap-[18px] max-[880px]:grid-cols-1">
          <article className="cmg-draw-card reveal">
            <header className="cmg-draw-card__head">
              <span className="cmg-draw-live" aria-hidden="true" />
              <div>
                <h3 className="cmg-draw-card__title">Express Entry rounds</h3>
                <p className="cmg-draw-card__sub">Federal invitation rounds published by IRCC.</p>
              </div>
            </header>

            <LatestExpressEntryDraws />

            <footer className="cmg-draw-card__foot">
              <Link href={href("/immigration-draws")} className="cmg-inline-link inline-flex items-center gap-[7px] text-[13px] font-extrabold">
                <span>See all draws</span>
                <ArrowUpRight width={16} height={16} aria-hidden="true" />
              </Link>
            </footer>
          </article>

          <article className="cmg-draw-card reveal" style={{ "--delay": "70ms" }}>
            <header className="cmg-draw-card__head">
              <span className="cmg-draw-live cmg-draw-live--slow" aria-hidden="true" />
              <div>
                <h3 className="cmg-draw-card__title">Provincial nominee rounds</h3>
                <p className="cmg-draw-card__sub">Latest published round per province, indexed from provincial sources.</p>
              </div>
            </header>

            <ul className="cmg-draw-list m-0 grid list-none gap-0 p-0">
              {pnpHighlights.map((draw) => (
                <li key={draw.id} className="cmg-draw-row">
                  <span className="cmg-draw-row__label">
                    <strong className="cmg-draw-row__name">
                      <span className="cmg-draw-row__badge">{draw.abbreviation}</span>
                      {draw.stream}
                    </strong>
                    <span className="cmg-draw-row__date">{draw.date}</span>
                  </span>
                  <span className="cmg-draw-row__metric">
                    <small>Cut-off</small>
                    <strong>{draw.signal}</strong>
                  </span>
                  <span className="cmg-draw-row__metric">
                    <small>Invited</small>
                    <strong>{draw.invitationCount.toLocaleString("en-CA")}</strong>
                  </span>
                </li>
              ))}
            </ul>

            <footer className="cmg-draw-card__foot">
              <Link href={href("/pnp-draws")} className="cmg-inline-link inline-flex items-center gap-[7px] text-[13px] font-extrabold">
                <span>See all PNP draws</span>
                <ArrowUpRight width={16} height={16} aria-hidden="true" />
              </Link>
            </footer>
          </article>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 reveal">
          <p className="!m-0 inline-flex items-center gap-[7px] !text-[12px] !leading-[1.6] !text-[var(--muted)]">
            <Radio width={13} height={13} className="text-[var(--primary)]" aria-hidden="true" />
            Draw data checked {checkedAt} ET. Always confirm against the official IRCC and provincial notices before you act.
          </p>
          <Link
            href={href("/blog/canada-immigration-processing-times")}
            className="cmg-inline-link text-[12px] font-extrabold"
          >
            <span>Current processing times</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
