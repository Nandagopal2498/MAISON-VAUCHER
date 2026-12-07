import { Metadata } from "next";
import { redirect } from "next/navigation";
import { salons } from "@/data/salons";
import { ContactForm } from "@/components/contact/ContactForm";
import { MobilePageHeader } from "@/components/layout/MobilePageHeader";
import { MobilePageFooter } from "@/components/layout/MobilePageFooter";

export const metadata: Metadata = {
  title: "Contact Salon | Maison Vaucher",
  description: "Mumbai & Geneva horological concierge.",
};

interface ContactPageProps {
  searchParams: Promise<{ order?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  if (params?.order) {
    redirect(`/track-order?order=${encodeURIComponent(params.order)}`);
  }

  const mumbaiSalon = salons[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Maison Vaucher Mumbai Flagship Salon",
    address: {
      "@type": "PostalAddress",
      streetAddress: "18 Rope Walk Lane, Kala Ghoda, Fort",
      addressLocality: "Mumbai",
      postalCode: "400001",
      addressCountry: "IN",
    },
    telephone: mumbaiSalon?.phone ?? "+91 22 4901 8800",
    openingHours: "Mo-Sa 11:00-19:30",
  };

  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <MobilePageHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 md:py-16 lg:px-8">
        <div className="mb-6 md:mb-10">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-[#F5F2EB] sm:text-4xl">
            Contact Salon
          </h1>
          <p className="mt-1.5 text-sm text-[#A8A29E] sm:text-base">
            Mumbai &amp; Geneva horological concierge.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-4 md:col-span-5">
            {salons.map((salon, index) => (
              <div
                key={salon.label}
                className="rounded-sm border border-[#222222] bg-[#111111] p-5"
              >
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C9A24B] uppercase">
                  {salon.label}
                </p>
                <p className="mt-2 text-sm font-medium text-[#F5F2EB]">
                  {salon.address}
                </p>
                <p className="mt-1.5 text-xs text-[#A8A29E]">
                  {salon.hours} · {salon.phone}
                </p>

                {index === 0 ? (
                  <div
                    role="img"
                    aria-label="Map showing the Mumbai flagship salon"
                    className="relative mt-4 grid h-36 grid-cols-4 grid-rows-4 overflow-hidden rounded-sm border border-[#222222] bg-[#0B0B0B]"
                  >
                    {Array.from({ length: 16 }).map((_, cellIdx) => (
                      <div
                        key={cellIdx}
                        className="border-r border-b border-[#1C1C1C] last:border-r-0"
                      />
                    ))}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A24B]/60 bg-[#C9A24B]/15">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#C9A24B]" />
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </main>

      <MobilePageFooter />
    </div>
  );
}
