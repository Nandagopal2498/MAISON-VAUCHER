import { ShieldCheck, Truck, LucideIcon } from "lucide-react";
import {
  MIN_WATCH_PRICE,
  MAX_INSURED_VALUE,
  WARRANTY_YEARS,
} from "@/lib/constants";
import { formatINR } from "@/lib/format";

export interface AboutFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const aboutCopy = {
  eyebrow: "GENEVA 1984 · MUMBAI SALON",
  title: "Independent Horology, Direct to You",
  subtitle: `Curating authenticated watches from ${formatINR(MIN_WATCH_PRICE)} to ${formatINR(MAX_INSURED_VALUE)} in transparent Indian Rupees with zero account barriers.`,
  ctaLabel: "EXPLORE COLLECTION",
  heroImage: "/images/about-hero.jpg",
  heroAlt: "Maison Vaucher Atelier",
} as const;

export const aboutFeatures: AboutFeature[] = [
  {
    icon: ShieldCheck,
    title: "24-Point Inspection",
    description: `Every watch is authenticated by WOSTEP-certified watchmakers with a ${WARRANTY_YEARS}-year Maison warranty.`,
  },
  {
    icon: Truck,
    title: "Armored Pan-India Delivery",
    description:
      "Complimentary insured courier across India with signature handover.",
  },
];
