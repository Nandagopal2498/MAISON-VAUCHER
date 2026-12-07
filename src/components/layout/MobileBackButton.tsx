"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function MobileBackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back"
      className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#222222] bg-[#111111] text-[#F5F2EB] transition-colors hover:border-[#C9A24B]/50 hover:text-[#C9A24B]"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
