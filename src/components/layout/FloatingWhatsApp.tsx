"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { CONCIERGE_CONTACT } from "@/data/salons";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname === "/checkout") return null;

  return (
    <a
      href={CONCIERGE_CONTACT.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Maison Vaucher WhatsApp Concierge"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A24B] bg-[#111111]/95 text-[#C9A24B] shadow-lg backdrop-blur-md transition-transform hover:scale-105 md:hidden"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}
