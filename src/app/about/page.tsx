import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { aboutCopy, aboutFeatures } from "@/data/about";
import { MobilePageHeader } from "@/components/layout/MobilePageHeader";
import { MobilePageFooter } from "@/components/layout/MobilePageFooter";

export const metadata: Metadata = {
  title: "About Maison Vaucher | Geneva 1984 · Mumbai Salon",
  description: aboutCopy.subtitle,
};

export default function AboutPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <MobilePageHeader />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 md:py-16 lg:px-8">
        {/* Hero Image + Intro */}
        <section className="space-y-6 md:grid md:grid-cols-12 md:items-center md:gap-10 md:space-y-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#222222] bg-[#111111] md:col-span-6">
            <Image
              src={aboutCopy.heroImage}
              alt={aboutCopy.heroAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-4 md:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#C9A24B] uppercase">
              {aboutCopy.eyebrow}
            </p>
            <h1 className="font-serif text-3xl leading-[1.15] font-normal tracking-tight text-[#F5F2EB] sm:text-4xl lg:text-[42px]">
              {aboutCopy.title}
            </h1>
            <p className="text-sm leading-relaxed text-[#A8A29E] sm:text-base">
              {aboutCopy.subtitle}
            </p>
            <div className="hidden pt-2 md:block">
              <Link
                href="/shop"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#C9A24B] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#D8B45E]"
              >
                {aboutCopy.ctaLabel}
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section
          aria-label="Maison Vaucher Standards"
          className="mt-8 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 md:gap-6"
        >
          {aboutFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-sm border border-[#222222] bg-[#111111] p-5 sm:p-6"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#C9A24B]/30 bg-[#C9A24B]/10 text-[#C9A24B]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-normal text-[#F5F2EB]">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Mobile CTA */}
        <div className="mt-6 md:hidden">
          <Link
            href="/shop"
            className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#C9A24B] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#D8B45E]"
          >
            {aboutCopy.ctaLabel}
          </Link>
        </div>
      </main>

      <MobilePageFooter />
    </div>
  );
}
