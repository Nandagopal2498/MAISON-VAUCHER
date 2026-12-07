import Link from "next/link";

const MOBILE_FOOTER_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/shipping", label: "Shipping" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/track-order", label: "Track Order" },
] as const;

export function MobilePageFooter() {
  return (
    <footer className="border-t border-[#1E1E1E] bg-[#0B0B0B] px-4 py-6 text-center md:hidden">
      <nav
        aria-label="Footer navigation"
        className="mb-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
      >
        {MOBILE_FOOTER_LINKS.map((link, index) => (
          <span key={link.href} className="inline-flex items-center">
            <Link
              href={link.href}
              className="inline-flex min-h-[44px] items-center px-2 text-xs text-[#9E988E] transition-colors hover:text-[#C9A24B]"
            >
              {link.label}
            </Link>
            {index < MOBILE_FOOTER_LINKS.length - 1 ? (
              <span className="text-[#4B463E]" aria-hidden="true">
                ·
              </span>
            ) : null}
          </span>
        ))}
      </nav>
      <p className="text-[11px] tracking-wide text-[#7E786F]">
        © 2026 Maison Vaucher Genève · Guest Checkout
      </p>
    </footer>
  );
}
