import Image from "next/image";
import { site } from "@/config/site";
import HeroCardShell from "./HeroCardShell";

export default function HeroPankajPhotoCard() {
  return (
    <HeroCardShell
      ariaLabel={`Portrait of ${site.rcic.consultant.nameWithCredential}`}
      className="hero-pankaj-photo-card group/photo -translate-y-[50%] max-[880px]:!translate-y-0 !border-[color-mix(in_srgb,var(--template-on-primary)_24%,transparent)] max-[880px]:!border-[color-mix(in_srgb,var(--template-on-primary)_24%,transparent)]"
    >
      <div className="relative mx-auto flex min-h-[440px] w-full max-w-[520px] flex-1 items-stretch justify-center rounded-[20px] border border-[color-mix(in_srgb,var(--template-on-primary)_22%,transparent)] bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--primary)_14%,transparent),transparent_62%),linear-gradient(145deg,color-mix(in_srgb,var(--surface)_94%,transparent),var(--surface-alt))] p-[8px] shadow-[0_14px_30px_color-mix(in_srgb,var(--cmg-template-deep-surface)_20%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--template-on-primary)_13%,transparent)]">
        <div className="relative mx-auto min-h-[424px] w-full max-w-[480px] flex-1 overflow-hidden rounded-[14px] border border-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--surface-alt)_86%,var(--primary)_4%)]">
          <Image
            src="/images/hero/pankaj-khanna-rcic.jpg"
            alt={`Portrait of ${site.rcic.consultant.nameWithCredential} with Commonwealth Migration Group.`}
            fill
            sizes="(max-width: 480px) calc(100vw - 80px), (max-width: 880px) 480px, 330px"
            className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] min-[881px]:group-hover/photo:scale-[1.025]"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--template-on-primary)_8%,transparent),transparent_28%,transparent_72%,color-mix(in_srgb,var(--primary)_8%,transparent))]" />
        </div>
      </div>
    </HeroCardShell>
  );
}
