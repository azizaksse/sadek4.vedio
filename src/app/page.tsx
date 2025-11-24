import { Hero } from "@/components/sections/hero";
import { Showreel } from "@/components/sections/showreel";
import { Services } from "@/components/sections/services";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { PricingTeaser } from "@/components/sections/pricing-teaser";
import { CTA } from "@/components/sections/cta";

import { TrustedBy } from "@/components/sections/trusted-by";
import { HeroScrollDemo } from "@/components/sections/hero-scroll-demo";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <TrustedBy />
      <Services />
      <FeaturedWork />
      <Process />
      <Testimonials />
      <PricingTeaser />
      <CTA />
    </div>
  );
}
