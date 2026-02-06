import { HeroSection } from "@/components/home/hero-section";
import { CategorySection } from "@/components/home/category-section";
import { FeaturedProperties } from "@/components/home/featured-properties";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { NewsSection } from "@/components/home/news-section";
import { CTASection } from "@/components/home/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProperties />
      <FeaturedProjects />
      <NewsSection />
      <CTASection />
    </>
  );
}
