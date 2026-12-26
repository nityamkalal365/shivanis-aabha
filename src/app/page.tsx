import React from "react";
import { Hero } from "@/components/home/Hero";
import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { BrandStory } from "@/components/home/BrandStory";
import { ClosingCta } from "@/components/home/ClosingCta";

export default function Home() {
  return (
    <div className="home-motion">
      <Hero />
      <CategorySection />
      <FeaturedSection />
      <BrandStory />
      <ClosingCta />
    </div>
  );
}
