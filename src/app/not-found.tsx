import React from "react";
import type { Metadata } from "next";
import { StatusCard } from "@/components/StatusCard";

export const metadata: Metadata = {
  title: "Page Not Found | Maison Vaucher",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <StatusCard
      eyebrow="ERROR 404"
      title="Reference Not Found"
      description="The timepiece or archive page you requested is no longer in our active vault. Explore the current Geneva & Mumbai collection instead."
      primaryLabel="BROWSE COLLECTION"
      primaryHref="/shop"
      secondaryLabel="RETURN HOME"
      secondaryHref="/"
    />
  );
}
