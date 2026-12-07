import React from "react";
import type { Metadata } from "next";
import { OrderConfirmationClient } from "@/components/checkout/OrderConfirmationClient";

export const metadata: Metadata = {
  title: "Order Confirmed | Maison Vaucher",
  description: "Your Maison Vaucher guest acquisition is confirmed.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OrderConfirmationPage() {
  return <OrderConfirmationClient />;
}
