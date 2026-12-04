import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { site } from "@/config/site";
import HeroCardShell from "./HeroCardShell";

export default function HeroPankajPhotoCard() {
  return (
    <HeroCardShell
      ariaLabel={`Portrait of ${site.rcic.consultant.nameWithCredential}`}
      className="hero-pankaj-photo-card group/photo -translate-y-[50%] max-[880px]:!translate-y-0 !border-[color-mix(in_srgb,var(--template-on-primary)_24%,transparent)] max-[880px]:!border-[color-mix(in_srgb,var(--template-on-primary)_24%,transparent)]"
    >
      <div className="relative mx-auto flex min-h-[440px] w-full max-w-[520px] flex-1 items-stretch justify-center rounded-[20px] border border-[color-mix(in_srgb,var(--template-on-primary)_22%,transparent)] bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--primary)_14%,transparent),transparent_62%),linear-gradient(145deg,color-mix(in_srgb,var(--surface)_94%,transparent),var(--surface-alt))] p-[8px] shadow-[0_14px_30px_color-mix(in_srgb,var(--cmg-template-deep-surface)_20%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--template-on-primary)_13%,transparent)]">
        <div className="relative mx-auto flex min-h-[424px] w-full max-w-[480px] flex-1 flex-col overflow-hidden rounded-[14px] border border-[color-mix(in_srgb,var(--template-on-primary)_14%,transparent)] bg-[color-mix(in_srgb,var(--surface-alt)_86%,var(--primary)_4%)]">
          <div className="relative min-h-[330px] flex-1 overflow-hidden bg-[color-mix(in_srgb,var(--surface-alt)_86%,var(--primary)_4%)] max-[480px]:min-h-[310px]">
            <Image
              src="/images/hero/pankaj-khanna-rcic.jpg"
              alt={`Portrait of ${site.rcic.consultant.nameWithCredential} with Commonwealth Migration Group.`}
              fill
              sizes="(max-width: 480px) calc(100vw - 80px), (max-width: 880px) 480px, 330px"
              className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] min-[881px]:group-hover/photo:scale-[1.025]"
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,color-mix(in_srgb,var(--template-on-primary)_8%,transparent),transparent_28%,transparent_72%,color-mix(in_srgb,var(--primary)_8%,transparent))]" />
          </div>

          <div className="relative z-[1] grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-[color-mix(in_srgb,var(--primary)_28%,var(--border))] bg-[linear-gradient(110deg,color-mix(in_srgb,var(--surface)_96%,transparent),color-mix(in_srgb,var(--surface-alt)_92%,var(--primary)_8%))] px-4 py-[13px] max-[480px]:grid-cols-1 max-[480px]:gap-2.5 max-[480px]:px-3.5 max-[480px]:py-3">
            <div className="min-w-0">
              <p className="!m-0 !text-[9px] !font-extrabold !leading-none !tracking-[.16em] text-[var(--primary)] uppercase">Your consultant</p>
              <p className="!mb-0 !mt-[6px] !text-[17px] !font-extrabold !leading-[1.12] !tracking-[-.025em] text-[var(--ink)] max-[480px]:!text-[16px]">{site.rcic.consultant.nameWithCredential}</p>
              <p className="!mb-0 !mt-[4px] !text-[11px] !font-medium !leading-[1.35] text-[var(--muted)]">Principal Immigration Consultant</p>
            </div>

            <a
              href={site.rcic.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${site.rcic.consultant.name} on the CICC public register`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[color-mix(in_srgb,var(--primary)_22%,var(--border))] bg-[color-mix(in_srgb,var(--surface)_72%,transparent)] px-[11px] py-[7px] text-[var(--ink)] no-underline shadow-[inset_0_1px_0_color-mix(in_srgb,var(--template-on-primary)_50%,transparent)] transition-[border-color,background,transform] duration-200 hover:-translate-y-px hover:border-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_7%,var(--surface))] max-[480px]:w-fit"
            >
              <ShieldCheck className="flex-none text-[var(--primary)]" width={17} height={17} aria-hidden="true" />
              <span className="flex flex-col gap-[3px]">
                <span className="text-[8px] font-extrabold leading-none tracking-[.12em] text-[var(--muted)] uppercase">CICC licence</span>
                <span className="text-[11px] font-extrabold leading-none tracking-[.03em]">{site.rcic.number}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </HeroCardShell>
  );
}
