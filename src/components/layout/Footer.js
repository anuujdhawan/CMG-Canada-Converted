import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";
import { GraduationCap, MapPin, Phone, Mail, ArrowUpRight, ShieldCheck, Sparkles, CreditCard } from "lucide-react";
import { socialIcons } from "@/components/ui/SocialIcons";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";

const SOCIAL_ITEMS = [
  { key: "linkedin", label: `${site.displayName} on LinkedIn` },
  { key: "tiktok", label: `${site.displayName} on TikTok` },
  { key: "facebook", label: `${site.displayName} on Facebook` },
  { key: "instagram", label: `${site.displayName} on Instagram` },
  { key: "youtube", label: `${site.displayName} on YouTube` },
];

const PAYMENT_LOGOS = [
  { key: "visa", label: "Visa", src: "/images/payments/visa.webp", width: 223, height: 140 },
  { key: "mastercard", label: "Mastercard", src: "/images/payments/mastercard.webp", width: 223, height: 140 },
  { key: "apple-pay", label: "Apple Pay", src: "/images/payments/apple-pay.webp", width: 140, height: 140 },
  { key: "google-pay", label: "Google Pay", src: "/images/payments/google-pay.webp", width: 140, height: 140 },
];

function LinkColumn({ title, links }) {
  const isContact = title === "Contact";
  const isTools = title === "Tools & Resources";

  return (
    <nav aria-label={title} className={`site-footer__col${isContact ? ` ${styles.contactColumn} site-footer__col--contact` : ""}${isTools ? ` ${styles.toolsColumn}` : ""}`}>
      <p className="site-footer__col-title flex items-center gap-2 m-[0_0_.9rem] text-(--brand-navy-dark) text-[.68rem] max-[768px]:text-[.875rem] max-[768px]:mb-3 font-extrabold tracking-[.14em] leading-[1.2] uppercase">
        <span className="site-footer__col-title-line h-0.5 w-[1.4rem] shrink-0 rounded-full bg-primary" aria-hidden />
        {title}
      </p>
      <ul className={`site-footer__col-list grid gap-[.42rem] m-0 list-none p-0${isContact ? ` ${styles.contactList}` : ""}${isTools ? ` ${styles.toolsList}` : ""}`}>
        {links.map((link) => (
          <li key={link.href + link.label} className="min-w-0">
            {link.external ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="site-footer__link group inline-flex items-center gap-[.3rem] text-muted text-[.82rem] font-semibold leading-[1.45] no-underline transition-[color,transform] duration-180 ease-in-out hover:translate-x-0.5 hover:text-[red]">
                <span>{link.label}</span>
                <ArrowUpRight className="site-footer__link-arrow text-primary opacity-0 -translate-x-1 transition-[opacity,transform] duration-180 ease-in-out group-hover:translate-x-0 group-hover:opacity-100" size={12} aria-hidden />
              </a>
            ) : (
              <Link href={link.href} className="site-footer__link group inline-flex items-center gap-[.3rem] text-muted text-[.82rem] font-semibold leading-[1.45] no-underline transition-[color,transform] duration-180 ease-in-out hover:translate-x-0.5 hover:text-[red]">
                <span>{link.label}</span>
                <ArrowUpRight className="site-footer__link-arrow text-primary opacity-0 -translate-x-1 transition-[opacity,transform] duration-180 ease-in-out group-hover:translate-x-0 group-hover:opacity-100" size={12} aria-hidden />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = SOCIAL_ITEMS.filter(({ key }) => site.social[key]);
  const linkColumns = navigation.footer;

  return (
    <footer className="site-footer relative isolate overflow-hidden border-t border-line bg-[linear-gradient(180deg,#fff_0%,var(--brand-surface)_38%,var(--brand-surface-alt)_100%)] text-ink">
      {/* Top accent — uses the configured primary gradient */}
      <div className="site-footer__accent absolute inset-x-0 top-0 z-3 h-1 bg-[linear-gradient(90deg,var(--brand-primary),var(--brand-primary-light),var(--brand-gold))]" aria-hidden />
      {/* Ambient decor — all colors from the active CSS variables */}
      <div className="site-footer__bg absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden>
        <div className="site-footer__grid-pattern absolute inset-0 opacity-[.045] bg-[linear-gradient(var(--brand-primary)_1px,transparent_1px),linear-gradient(90deg,var(--brand-primary)_1px,transparent_1px)] bg-size-[56px_56px] mask-[linear-gradient(180deg,black_0%,transparent_78%)]" />
        <div className="site-footer__orb site-footer__orb--a absolute -top-24 -right-16 size-120 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand-primary)_7%,transparent)_0%,transparent_68%)] blur-[18px] pointer-events-none" />
        <div className="site-footer__orb site-footer__orb--b absolute -bottom-40 -left-24 size-144 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand-gold)_6%,transparent)_0%,transparent_70%)] blur-[18px] pointer-events-none" />
      </div>

      <div className="site-footer__inner relative z-1 max-w-7xl mx-auto px-5 md:px-8">
        {/* Main grid */}
        <div className={`${styles.main} site-footer__main grid items-start gap-x-10 gap-y-6 py-10 pb-7 max-[720px]:py-[2.25rem_0_1.5rem]`}>
          {/* Brand */}
          <div className="site-footer__brand min-w-0">
            <Link href="/" className={styles.logoLink} aria-label={`${site.displayName} — home`}>
              <Image
                src={site.logos.brandLight}
                alt={`${site.displayName} logo`}
                width={1600}
                height={899}
                sizes="(max-width: 720px) 100vw, 384px"
                className={`${styles.logoImage} ${styles.lightLogo}`}
              />
              <Image
                src={site.logos.brandDark}
                alt={`${site.displayName} logo`}
                width={1600}
                height={899}
                sizes="(max-width: 720px) 100vw, 384px"
                className={`${styles.logoImage} ${styles.darkLogo}`}
              />
            </Link>

            <p className="site-footer__tagline mt-[.9rem] text-(--brand-navy-dark) text-[.95rem] font-semibold tracking-[-.015em] leading-[1.3]">
              {site.tagline}
            </p>

            <p className="site-footer__desc mt-[.65rem] max-w-md text-muted text-[.78rem] leading-[1.65]">
              Pankaj Khanna, a licensed RCIC, advises clients across Canada on Express Entry, PNP streams, LMIA matters, work and study permits, family sponsorship, and refusal responses.
            </p>

            {/* Licence badge — links straight to the licensee record on the CICC
                public register so the claim is verifiable in one click rather
                than taken on trust. */}
            <a
              href={site.rcic.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__rcic inline-flex items-center gap-2 mt-4 rounded-full border border-[color-mix(in_srgb,var(--brand-primary)_14%,var(--brand-border))] bg-accent-soft text-(--brand-navy-dark) px-3 py-2 text-[.68rem] font-extrabold tracking-[.02em] leading-none no-underline transition-colors hover:border-[color-mix(in_srgb,var(--brand-primary)_42%,var(--brand-border))]"
            >
              <span className="site-footer__rcic-icon inline-flex size-6 items-center justify-center rounded-full bg-primary text-white">
                <GraduationCap size={14} aria-hidden />
              </span>
              <span>Licensed RCIC · Licence No. {site.rcic.number} · CICC-regulated</span>
              <ShieldCheck size={12} className="site-footer__rcic-check text-success" aria-hidden />
              <ArrowUpRight size={12} className="site-footer__rcic-out" aria-hidden />
            </a>

            {/* Contact */}
            <div className="site-footer__contact grid gap-[.55rem] mt-[1.15rem]">
              <p className="site-footer__locations-label m-[0_0_.1rem] text-(--brand-navy-dark) text-[.6875rem] font-extrabold tracking-[.14em] leading-[1.2] uppercase">Our office</p>
              <div className="site-footer__locations grid gap-2">
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.officeCard} site-footer__office site-footer__office--primary grid gap-[.45rem] rounded-[.8rem] border border-l-[3px] border-line border-l-primary bg-[color-mix(in_srgb,#fff_72%,var(--brand-surface))] text-muted px-3 py-[.7rem] text-[.72rem] leading-[1.45] no-underline transition-[border-color,background,transform] duration-180 ease-in-out hover:-translate-y-px hover:border-[color-mix(in_srgb,var(--brand-primary)_32%,var(--brand-border))] hover:bg-[#ffffff]`}
                >
                  <span className="site-footer__office-heading flex items-center gap-[.55rem]">
                    <span className="site-footer__contact-icon inline-flex size-[1.65rem] shrink-0 items-center justify-center mt-[.02rem] rounded-[.55rem] border border-line bg-white text-primary">
                      <MapPin size={13} aria-hidden />
                    </span>
                    <span className="grid gap-[.12rem] text-(--brand-navy-dark)">
                      <strong className="text-[.72rem] font-extrabold leading-tight">{site.name}</strong>
                      <small className="text-primary-dark text-[.6rem] font-extrabold tracking-[.08em] leading-[1.2] uppercase">Canada</small>
                    </span>
                  </span>
                  <span className="site-footer__office-address grid gap-[.1rem] pl-[2.2rem]">
                    <span>{site.address.line1}</span>
                    {[
                      site.address.city,
                      [site.address.region, site.address.postal].filter(Boolean).join(" "),
                      site.address.country,
                    ].filter(Boolean).join(", ")}
                  </span>
                </a>
                {/* <a
                  href={site.sisterConcern.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__office site-footer__office--sister grid gap-[.45rem] rounded-[.8rem] border border-l-[3px] border-line border-l-(--brand-gold) bg-[color-mix(in_srgb,#fff_72%,var(--brand-surface))] text-muted px-3 py-[.7rem] text-[.72rem] leading-[1.45] no-underline transition-[border-color,background,transform] duration-180 ease-in-out hover:-translate-y-px hover:border-[color-mix(in_srgb,var(--brand-primary)_32%,var(--brand-border))] hover:bg-[#ffffff]"
                >
                  <span className="site-footer__office-heading flex items-center gap-[.55rem]">
                    <span className="site-footer__contact-icon inline-flex size-[1.65rem] shrink-0 items-center justify-center mt-[.02rem] rounded-[.55rem] border border-line bg-white text-primary">
                      <MapPin size={13} aria-hidden />
                    </span>
                    <span className="grid gap-[.12rem] text-(--brand-navy-dark)">
                      <strong className="text-[.72rem] font-extrabold leading-tight">{site.sisterConcern.name} </strong>
                      <small className="text-(--brand-gold) text-[.6rem] font-extrabold tracking-[.08em] leading-[1.2] uppercase">Dubai</small>
                    </span>
                  </span>
                  <span className="site-footer__office-address grid gap-[.1rem] pl-[2.2rem]">{site.sisterConcern.address}</span>
                </a>  */}
                <div className={`${styles.contactCard} site-footer__office site-footer__contact-card grid items-start gap-2 rounded-[.8rem] border border-l-[3px] border-line border-l-primary bg-[color-mix(in_srgb,#fff_72%,var(--brand-surface))] px-3 py-[.65rem] text-muted transition-[border-color,background,transform] duration-180 ease-in-out hover:-translate-y-px hover:border-[color-mix(in_srgb,var(--brand-primary)_32%,var(--brand-border))] hover:bg-[#ffffff]`}>
                  <a href={site.phoneHref} className="site-footer__contact-row flex items-center gap-[.6rem] text-muted text-[.78rem] leading-[1.45] no-underline transition-colors duration-180 ease-in-out hover:text-primary-dark">
                    <span className="site-footer__contact-icon inline-flex size-[1.65rem] shrink-0 items-center justify-center rounded-[.55rem] border border-line bg-white text-primary">
                      <Phone size={13} aria-hidden />
                    </span>
                    <span>{site.phone}</span>
                  </a>
                  <a href={site.emailHref} className="site-footer__contact-row flex items-center gap-[.6rem] text-muted text-[.78rem] leading-[1.45] no-underline transition-colors duration-180 ease-in-out hover:text-primary-dark">
                    <span className="site-footer__contact-icon inline-flex size-[1.65rem] shrink-0 items-center justify-center rounded-[.55rem] border border-line bg-white text-primary">
                      <Mail size={13} aria-hidden />
                    </span>
                    <span>{site.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social + CTA */}
            <div className="site-footer__brand-actions flex flex-wrap items-center gap-3 mt-[1.15rem] max-[520px]:flex-col max-[520px]:items-start">
              {socialLinks.length > 0 && (
                <div className="site-footer__social flex items-center gap-[.45rem]">
                  {socialLinks.map(({ key, label }) => {
                    const Icon = socialIcons[key];
                    return (
                      <a
                        key={key}
                        href={site.social[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="site-footer__social-link inline-flex size-[2.15rem] items-center justify-center rounded-full border border-line bg-white text-primary shadow-[0_2px_8px_color-mix(in_srgb,var(--brand-primary)_4%,transparent)] transition-[transform,background,color,border-color] duration-180 ease-in-out hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-[#ffffff]"
                      >
                        <Icon className="h-3.75 w-3.75" />
                        <span className="sr-only">{label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
              <div className="site-footer__cta-row flex flex-wrap items-start gap-[.6rem]">
                <Link href={site.ctas.assessment.href} className="site-footer__cta inline-flex items-center gap-[.45rem] rounded-full border border-primary bg-primary px-[.95rem] py-[.6rem] text-white text-[.75rem] font-extrabold tracking-[.02em] shadow-[0_8px_18px_color-mix(in_srgb,var(--brand-primary)_18%,transparent)] transition-[transform,background,border-color] duration-180 ease-in-out hover:-translate-y-px hover:border-primary-dark hover:bg-primary-dark hover:text-[#ffffff]">
                  <Sparkles size={14} aria-hidden />
                  Free Assessment
                </Link>
                <div className="site-footer__pay-group flex flex-col items-start gap-[.65rem]">
                  <Link href={site.ctas.payment.href} className="site-footer__cta inline-flex items-center gap-[.45rem] rounded-full border border-primary bg-primary px-[.95rem] py-[.6rem] text-white text-[.75rem] font-extrabold tracking-[.02em] shadow-[0_8px_18px_color-mix(in_srgb,var(--brand-primary)_18%,transparent)] transition-[transform,background,border-color] duration-180 ease-in-out hover:-translate-y-px hover:border-primary-dark hover:bg-primary-dark hover:text-[#ffffff]">
                    <CreditCard size={14} aria-hidden />
                    Pay Online
                  </Link>
                  <div className="site-footer__pay-trust flex flex-col gap-2">
                    <p className="site-footer__pay-trust-label m-0 text-muted text-[.68rem] font-bold tracking-[.04em] uppercase">Powered by Stripe</p>
                    <div className="site-footer__pay-logos flex flex-wrap items-center gap-[.45rem]">
                      {PAYMENT_LOGOS.map((logo) => (
                          <span key={logo.key} className="site-footer__pay-logo inline-flex h-7 items-center justify-center rounded-lg border border-line bg-white px-[.4rem] py-1 shadow-[0_2px_8px_color-mix(in_srgb,var(--brand-primary)_4%,transparent)]">
                          <Image className="h-full w-auto object-contain" src={logo.src} alt={logo.label} width={logo.width} height={logo.height} sizes="64px" />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="site-footer__hours mt-[.9rem] text-muted text-[.7rem] font-semibold leading-[1.45]">
              {site.hours} <span className="text-[color-mix(in_srgb,var(--brand-muted)_72%,transparent)] font-medium">· {site.timezone}</span>
            </p>
          </div>

          {/* Link columns */}
          <div className={`${styles.links} site-footer__links grid items-start gap-x-6 gap-y-6 pt-[.35rem]`}>
            {linkColumns.map((col) => (
              <LinkColumn key={col.title} title={col.title} links={col.links} />
            ))}
            {site.listings?.length > 0 && (
              <section className={styles.directoryProfiles} aria-labelledby="footer-directory-profiles-title">
                <p id="footer-directory-profiles-title" className={styles.directoryProfilesTitle}>Find us online</p>
                <div className={styles.directoryBadgeGrid}>
                  {site.listings.map((listing) => (
                    <a
                      key={listing.id}
                      href={listing.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${listing.name} profile (opens in a new tab)`}
                      className={styles.directoryBadgeLink}
                    >
                      <Image
                        src={listing.image}
                        alt={`${listing.name} badge`}
                        width={listing.imageWidth || 900}
                        height={listing.imageHeight || 300}
                        sizes="(max-width: 520px) 100vw, (max-width: 1100px) 42vw, 27vw"
                        className={styles.directoryBadgeImage}
                      />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="site-footer__bottom mt-[1.35rem] border-t border-line pt-[1.15rem] pb-[.35rem]">
          <div className="site-footer__bottom-row flex flex-wrap items-center justify-between gap-x-5 gap-y-[.85rem] max-[720px]:flex-col max-[720px]:items-start">
            <p className="site-footer__copyright m-0 text-(--brand-navy-dark) text-[.76rem] font-bold leading-[1.4]">
              © {year} {site.displayName} All rights reserved.
              <span className="site-footer__dot mx-[.45rem] text-line" aria-hidden>
                ·
              </span>
              <span className="site-footer__corp text-muted font-semibold">Ontario Corporation No. 1001703121</span>
              <span className="site-footer__dot mx-[.45rem] text-line" aria-hidden>
                ·
              </span>
              <span className="site-footer__regulator text-muted italic font-semibold">Licensed by the {site.rcic.regulator}</span>
            </p>
            <nav className="site-footer__legal flex flex-wrap items-center gap-[.55rem] text-muted text-[.76rem] font-bold [&_a]:no-underline [&_a]:transition-colors [&_a]:duration-180 [&_a]:ease-in-out [&_a:hover]:text-primary-dark [&_a:hover]:underline [&_a:hover]:underline-offset-[3px]" aria-label="Legal">
              <Link href={site.legal.privacy.href}>{site.legal.privacy.label}</Link>
              <span className="site-footer__legal-dot text-line" aria-hidden>
                ·
              </span>
              <Link href={site.legal.terms.href}>{site.legal.terms.label}</Link>
              <span className="site-footer__legal-dot text-line" aria-hidden>
                ·
              </span>
              <Link href={site.legal.disclaimer.href}>{site.legal.disclaimer.label}</Link>
              <span className="site-footer__legal-dot text-line" aria-hidden>
                ·
              </span>
              <Link href={site.legal.refund.href}>{site.legal.refund.label}</Link>
            </nav>
          </div>

          <p className="site-footer__disclaimer m-[.85rem_0_0] rounded-[.85rem] border border-[color-mix(in_srgb,var(--brand-primary)_8%,var(--brand-border))] bg-[color-mix(in_srgb,var(--brand-accent-soft)_55%,#fff)] text-muted px-4 py-3 text-[.68rem] italic leading-[1.6] text-center">
            {site.tradingName} is a trading name. The content on this site is for general information only and does not constitute
            legal advice. Immigration outcomes depend on individual circumstances and current IRCC requirements. {site.displayName}{" "}
            <strong className="text-primary-dark font-extrabold not-italic">does not guarantee</strong> visa approval.
          </p>
        </div>
      </div>
    </footer>
  );
}
