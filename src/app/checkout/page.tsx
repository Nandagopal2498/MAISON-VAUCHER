import React from "react";
import type { Metadata } from "next";
import { CheckoutHeader } from "@/components/checkout/CheckoutHeader";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Guest Acquisition | Checkout",
  description: "Complete your Maison Vaucher order directly without an account.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return (
    <>
      <CheckoutHeader />
      <CheckoutForm />
    </>
  );
}
