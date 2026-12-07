import { INSURED_VALUE_LIMIT, WHITE_GLOVE_FEE } from "@/lib/constants";
import { formatINR } from "@/lib/format";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "account",
    question: "Do I need an account to purchase a timepiece?",
    answer:
      "No. Maison Vaucher operates exclusively via private guest checkout. Your bag is saved locally in your browser, and you can track any shipment using your Order ID and phone number.",
  },
  // Draft copy — items 2 to 4 may be updated before launch
  {
    id: "payments",
    question: "Which INR payment methods are accepted?",
    answer:
      "We accept credit and debit cards, UPI, and Cash on Delivery on eligible orders. All prices are shown in INR with no hidden charges at checkout.",
  },
  {
    id: "warranty",
    question: "Are all watches covered by warranty and authenticity papers?",
    answer:
      "Yes. Every timepiece passes our 24-point bench inspection and ships with its authenticity documentation and warranty papers.",
  },
  {
    id: "shipping",
    question: "How does insured shipping work across India?",
    answer: `Orders travel by armored courier in 2–4 business days, fully insured up to ${formatINR(
      INSURED_VALUE_LIMIT
    )} per parcel, and are handed over against a government ID signature. Same-day white-glove delivery is available in Mumbai and Delhi NCR for ${formatINR(
      WHITE_GLOVE_FEE
    )}.`,
  },
];
