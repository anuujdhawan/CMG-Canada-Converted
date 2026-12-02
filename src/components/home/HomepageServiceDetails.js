import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Receipt, ShieldCheck } from "lucide-react";
import { site } from "@/config/site";

/**
 * Published professional fees.
 *
 * The nine rows are the maximum professional fee per service, in CAD. They are
 * intentionally a table rather than cards: visitors scan for one row, and a
 * table keeps the numbers on a shared baseline so they can be compared.
 */
const SERVICE_FEES = [
  ["Express Entry & OINP profile creation", "$3,500"],
  ["Spousal sponsorship (PR)", "$3,500"],
  ["LMIA + work permit", "$6,000"],
  ["Temporary resident permit (TRP)", "$5,000"],
  ["Study permit", "$1,500"],
  ["Visitor visa / Super Visa", "$1,500"],
  ["Spousal open work permit", "$1,500"],
  ["Open work permit extension", "$750"],
  ["PGWP after studies", "$500"],
];

const FEE_NOTES = [
  {
    icon: Receipt,
    title: "Government fees are separate",
    body: "IRCC fees are charged at cost and shown on their own line before you sign.",
  },
  {
    icon: BadgeCheck,
    title: "One fee schedule, every province",
    body: "The same professional fee applies wherever you live; only sales tax changes.",
  },
  {
    icon: ShieldCheck,
    title: "Written before you pay",
    body: "Your exact fee, scope and instalment plan are confirmed in writing first.",
  },
];

export default function HomepageServiceDetails() {
  return (
    <section
      id="fees"
      aria-labelledby="homepage-fees-title"
      className="section relative z-[1] scroll-mt-32 bg-[var(--surface-alt)] py-24 max-[880px]:py-18 max-[620px]:py-14"
    >
      <div className="section-inner mx-auto w-[var(--container)]">
        <header className="reveal mb-9 max-w-[720px]">
          <p className="eyebrow m-0 !mb-[18px] flex items-start gap-3 text-[var(--primary)] !font-extrabold !text-xs !leading-[1.65] tracking-[.18em] max-[480px]:tracking-[.09em] uppercase before:w-[38px] before:h-0.5 before:mt-1.5 before:flex-none before:bg-current before:content-['']">
            Fees and instalments
          </p>
          <h2 id="homepage-fees-title" className="!mb-3 !leading-[1.04]">Transparent fees</h2>
          <p id="homepage-fees-note" className="!m-0 !text-[var(--muted)]">
            Maximum professional fees in CAD. Government fees are extra; sales tax depends on your
            province. Your exact fee is confirmed in writing before you sign.
          </p>
        </header>

        <div className="grid items-start gap-6 min-[981px]:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)]">
          <div className="cmg-fee-table reveal min-w-0 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-soft)] min-[981px]:order-2">
            <table aria-describedby="homepage-fees-note" className="w-full border-collapse text-left text-[14px] leading-[1.4]">
              <thead className="cmg-fee-table__head text-[var(--ink)]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-extrabold max-[620px]:px-3.5">Service</th>
                  <th scope="col" className="px-5 py-4 text-right font-extrabold max-[620px]:px-3.5">
                    Professional fee, up to <span className="whitespace-nowrap">(CAD)</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {SERVICE_FEES.map(([service, fee]) => (
                  <tr key={service} className="cmg-fee-row border-t border-[var(--border)]">
                    <th scope="row" className="px-5 py-3 text-left font-semibold text-[var(--ink)] max-[620px]:px-3.5">
                      {service}
                    </th>
                    <td className="whitespace-nowrap px-5 py-3 text-right font-bold tabular-nums text-[var(--ink)] max-[620px]:px-3.5">
                      {fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <article className="reveal min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[var(--shadow-soft)] max-[620px]:p-5 min-[981px]:order-1">
            <h3 className="!mt-0 !mb-5 !text-[22px] !leading-[1.15]">How the fee works</h3>
            <ul className="m-0 grid list-none gap-[14px] p-0">
              {FEE_NOTES.map(({ icon: Icon, title, body }) => (
                <li key={title} className="cmg-fee-note">
                  <span className="cmg-fee-note__icon" aria-hidden="true">
                    <Icon width={17} height={17} />
                  </span>
                  <div className="min-w-0">
                    <strong className="block text-[14px] font-extrabold leading-snug text-[var(--ink)]">{title}</strong>
                    <p className="!mt-1 !mb-0 !text-[13px] !leading-[1.6] !text-[var(--muted)]">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href={site.ctas.primary.href}
              className="mt-6 inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3.5 text-[13px] font-extrabold leading-none !text-[var(--template-on-primary)] transition-transform hover:-translate-y-0.5"
            >
              Discuss fees and instalments <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
