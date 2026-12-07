import Link from "next/link";
import { Store } from "lucide-react";
import { MobileBackButton } from "./MobileBackButton";

export function MobilePageHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-[#1E1E1E] bg-[#0B0B0B]/95 px-4 pt-[env(safe-area-inset-top)] backdrop-blur-md md:hidden">
      <MobileBackButton />
      <Link
        href="/"
        className="font-serif text-sm tracking-[0.22em] text-[#F5F2EB] uppercase"
      >
        MAISON VAUCHER
      </Link>
      <Link
        href="/shop"
        aria-label="Go to shop"
        className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#222222] bg-[#111111] text-[#F5F2EB] transition-colors hover:border-[#C9A24B]/50 hover:text-[#C9A24B]"
      >
        <Store className="h-4 w-4" aria-hidden="true" />
      </Link>
    </header>
  );
}
