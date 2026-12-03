import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import HomeSectionHeading from "./HomeSectionHeading";

export default function HomepageDirectoryListings() {
  return (
    <section
      id="directory-profiles"
      aria-labelledby="directory-profiles-title"
      className="section relative z-[1] overflow-hidden border-y border-[var(--border)] bg-[var(--surface-alt)] py-[86px] max-[880px]:py-[72px] max-[620px]:py-14"
    >
      <div className="section-inner mx-auto w-[var(--container)]">
        <HomeSectionHeading
          eyebrow="Independent directory profiles"
          title="Explore our business listings"
          titleId="directory-profiles-title"
          lead="Find Commonwealth Migration Group on these independent directories. Each card opens the matching profile."
        />

        <div
          className="grid gap-[18px]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 330px), 1fr))" }}
        >
          {site.listings.map((listing, index) => (
            <a
              key={listing.id}
              href={listing.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-[18px] no-underline shadow-[var(--shadow-soft)] transition-[transform,border-color,box-shadow] duration-[250ms] ease-in-out before:absolute before:inset-x-0 before:top-0 before:z-[1] before:h-[3px] before:bg-[linear-gradient(90deg,var(--primary),var(--accent))] before:origin-left before:scale-x-[.28] before:transition-transform before:duration-[400ms] before:ease-[cubic-bezier(.2,.8,.2,1)] before:content-[''] hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--primary)_45%,var(--border))] hover:shadow-[var(--shadow-soft)] hover:before:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
              style={{ "--delay": `${index * 60}ms` }}
            >
              <div className="relative mb-5 aspect-[2.3/1] w-full overflow-hidden rounded-[16px] border border-black/[.08] bg-white">
                <Image
                  src={listing.image}
                  alt=""
                  fill
                  sizes="(max-width: 620px) 100vw, (max-width: 1120px) 50vw, 40vw"
                  className="object-cover"
                  style={{ objectPosition: listing.imagePosition }}
                />
              </div>

              <div className="flex flex-1 items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="m-0 text-[10px] font-extrabold uppercase tracking-[.14em] text-[var(--primary)]">
                    {listing.category}
                  </p>
                  <h3 className="!mb-0 !mt-2 !text-[19px] !font-extrabold !leading-[1.25] !text-[var(--ink)]">
                    {listing.name}
                  </h3>
                  <p className="!mb-0 !mt-2 !text-[13px] !leading-[1.55] !text-[var(--muted)]">
                    {listing.detail}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-extrabold text-[var(--primary)]">
                    View profile
                    <ArrowUpRight width={17} height={17} aria-hidden="true" />
                  </span>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--primary)] transition-[background,color,border-color] duration-200 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--template-on-primary)]">
                  <ArrowUpRight width={18} height={18} aria-hidden="true" />
                </span>
              </div>
              <span className="sr-only">Opens in a new tab.</span>
            </a>
          ))}
        </div>

        <p className="!mb-0 !mt-5 !text-[11px] !leading-[1.6] !text-[var(--muted)]">
          Directory names and artwork belong to their respective owners. These independent listings do not verify immigration licences or imply endorsement.
        </p>
      </div>
    </section>
  );
}
