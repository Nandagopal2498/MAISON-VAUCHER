import {
  MAX_INSURED_VALUE,
  WHITE_GLOVE_FEE,
  WHITE_GLOVE_CITIES,
  STANDARD_DELIVERY_BUSINESS_DAYS,
  RETURN_DAYS,
  REFUND_DAYS,
} from "@/lib/constants";
import { formatINR } from "@/lib/format";

export interface ShippingCard {
  eyebrow?: string;
  title: string;
  description: string;
  highlightAmount?: string;
}

export const shippingCards: ShippingCard[] = [
  {
    eyebrow: "STANDARD ARMORED COURIER",
    title: "Complimentary Across India",
    description: `${STANDARD_DELIVERY_BUSINESS_DAYS.min}–${STANDARD_DELIVERY_BUSINESS_DAYS.max} business days via insured vault courier up to ${formatINR(MAX_INSURED_VALUE)} per parcel.`,
    highlightAmount: formatINR(MAX_INSURED_VALUE),
  },
  {
    eyebrow: "SAME-DAY WHITE-GLOVE",
    title: `${WHITE_GLOVE_CITIES.join(" & ")} · ${formatINR(WHITE_GLOVE_FEE)}`,
    description:
      "Dedicated horologist hand-delivery with on-site bracelet sizing.",
    highlightAmount: formatINR(WHITE_GLOVE_FEE),
  },
  {
    title: `${RETURN_DAYS}-Day Easy Returns`,
    description: `Unworn watches with intact seals may be returned within ${RETURN_DAYS} days for a full INR refund in ${REFUND_DAYS} business days.`,
  },
];
