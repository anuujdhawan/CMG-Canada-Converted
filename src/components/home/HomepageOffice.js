import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { currentPagePath } from "@/config/pageRoutes";
import HomeSectionHeading from "./HomeSectionHeading";
import HomepageMapEmbed from "./HomepageMapEmbed";
import HomepageOfficeGallery from "./HomepageOfficeGallery";

const href = (path) => currentPagePath(path);

/**
 * Brampton office — the NAP block.
 *
 * Every value comes from `site.address` / `site.phone` so it cannot drift from
 * the footer, the Google Business Profile or the Apple Business Connect record.
 * The map is now a live Google embed (HomepageMapEmbed). The former photo card
 * is kept below as a commented-out block in case it needs restoring.
 */
export default function HomepageOffice() {
  const details = [
    {
      icon: MapPin,
      label: "Address",
      value: `${site.address.line1}, ${site.address.city}, ${site.address.region} ${site.address.postal}`,
      note: "Sandringham-Wellington",
      href: site.address.mapsUrl,
      external: true,
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Monday to Saturday, 9:30 a.m. to 6:30 p.m. ET",
      note: "Sunday closed",
    },
    {
      icon: MapPin,
      label: "Parking",
      value: "Free, in front of the building",
    },
    {
      icon: Phone,
      label: "Phone / WhatsApp",
      value: site.phone,
      href: site.phoneHref,
    },
    {
      icon: Mail,
      label: "Email",
      value: site.email,
      href: site.emailHref,
    },
  ];

  return (
    <section
      className="section relative z-[1] bg-[var(--surface-alt)] py-[104px] max-[1120px]:py-[88px] max-[880px]:py-[76px] max-[620px]:py-16 alt"
      id="brampton-office"
      aria-labelledby="brampton-office-title"
    >
      <div className="section-inner mx-auto w-[var(--container)]">
        <HomeSectionHeading
          eyebrow="Visit us or meet online"
          title="Visit our Brampton immigration office"
          lead="In-person visits are by appointment. Online consultations are available across Canada and worldwide."
        />

        <div className="grid items-stretch gap-[26px] min-[960px]:grid-cols-[1.06fr_.94fr] max-[880px]:grid-cols-1">
          <div className="cmg-office-panel reveal">
            <p className="cmg-office-panel__name">{site.name}</p>
            <ul className="m-0 grid list-none gap-0 p-0">
              {details.map(({ icon: Icon, label, value, note, href: linkHref, external }) => (
                <li key={label} className="cmg-office-row">
                  <span className="cmg-office-row__icon" aria-hidden="true">
                    <Icon width={16} height={16} />
                  </span>
                  <span className="cmg-office-row__body">
                    <small className="cmg-office-row__label">{label}</small>
                    {linkHref ? (
                      <a
                        href={linkHref}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="cmg-office-row__value cmg-inline-link"
                      >
                        <span>{value}</span>
                      </a>
                    ) : (
                      <span className="cmg-office-row__value">{value}</span>
                    )}
                    {note ? <span className="cmg-office-row__note">{note}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
            <p className="!mb-0 !mt-5 !text-[13px] !leading-[1.7] !text-[var(--muted)]">
              We welcome clients from Brampton, Mississauga, Caledon, Vaughan, Toronto and across the GTA.
            </p>
          </div>

          <HomepageMapEmbed />
        </div>

        <HomepageOfficeGallery />

        {/*
          Previous photo-based map card, kept for easy reversal.
          To restore: re-add `import Image from "next/image"` at the top of
          this file and replace <HomepageMapEmbed /> with the block below.

          <div className="cmg-map-card reveal" style={{ "--delay": "70ms" }}>
            <Image
              src="/images/locations/brampton/building-lobby.webp"
              alt="Lobby of the office building at 2250 Bovaird Drive East, Brampton"
              fill
              sizes="(max-width: 880px) 100vw, 520px"
              className="cmg-map-card__image"
            />
            <div className="cmg-map-card__wash" aria-hidden="true" />
            <div className="cmg-map-card__grid" aria-hidden="true" />
            <div className="cmg-map-card__pin" aria-hidden="true">
              <span className="cmg-pin-ring" />
              <MapPin width={18} height={18} />
            </div>
            <div className="cmg-map-card__foot">
              <p className="!m-0 !text-[11px] !font-extrabold !uppercase !tracking-[.16em] !text-[color-mix(in_srgb,var(--template-on-primary)_70%,transparent)]">
                {latitude.toFixed(4)}, {longitude.toFixed(4)}
              </p>
              <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="cmg-map-card__cta">
                <span>Open in Google Maps</span>
                <ArrowUpRight width={16} height={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        */}

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 reveal">
          <Link
            href={href("/locations/brampton")}
            className="cmg-inline-link inline-flex items-center gap-[7px] text-[13px] font-extrabold"
          >
            <span>Brampton office details</span>
            <ArrowUpRight width={16} height={16} aria-hidden="true" />
          </Link>
          <Link
            href={href("/contact/book-immigration-consultation-canada")}
            className="cmg-inline-link cmg-inline-link--muted text-[13px] font-extrabold"
          >
            <span>Book an appointment</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
