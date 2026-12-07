import React from "react";
import { Hero } from "@/components/sections/Hero";
import { BrandStrip } from "@/components/sections/BrandStrip";
import { FeaturedTimepieces } from "@/components/sections/FeaturedTimepieces";
import { NewArrivalsBestSellers } from "@/components/sections/NewArrivalsBestSellers";
import { TrustBar } from "@/components/sections/TrustBar";
import { Testimonials } from "@/components/sections/Testimonials";
import { ShopByBudget } from "@/components/sections/ShopByBudget";
import { RecentlyViewed } from "@/components/sections/RecentlyViewed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <FeaturedTimepieces />
      <NewArrivalsBestSellers />
      <ShopByBudget />
      <RecentlyViewed />
      <TrustBar />
      <Testimonials />
    </>
  );
}
