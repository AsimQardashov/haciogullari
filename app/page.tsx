import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";
import { AboutSection } from "@/components/sections/about-section";
import { AdvantagesSection } from "@/components/sections/advantages-section";
import { CategoriesSection } from "@/components/sections/categories-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ContactFormSection } from "@/components/sections/contact-form-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FeaturedCollectionSection } from "@/components/sections/featured-collection-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductionSection } from "@/components/sections/production-section";
import { StatisticsSection } from "@/components/sections/statistics-section";
import { categoryItems, collectionItems } from "@/lib/home";
import { getAllSiteImages, getFirstImageByCategory, getImageByCategoryAt, getLogoImage, getPrimaryHeroImage } from "@/lib/images";
import { getHomePageJsonLd } from "@/lib/seo";
import { getProductionVideos } from "@/lib/videos";

export default function HomePage() {
  const jsonLd = getHomePageJsonLd();
  const logoImage = getLogoImage();
  const heroImage = getPrimaryHeroImage();
  const productionVideos = getProductionVideos();
  const aboutImage = getImageByCategoryAt("living-room", 1);
  const ctaImage = getImageByCategoryAt("dining", 1);
  const galleryImages = getAllSiteImages();
  const categoryImages = Object.fromEntries(
    categoryItems.map((item) => [item.category, getFirstImageByCategory(item.category)]),
  );
  const collectionImages = collectionItems.map((item) => ({
    id: `${item.category}-${item.imageIndex}`,
    image: getImageByCategoryAt(item.category, item.imageIndex),
  }));

  return (
    <>
      <Navbar logoImage={logoImage} />
      <main className="min-h-screen bg-background" id="main-content">
        <HeroSection image={heroImage} />
        <CategoriesSection images={categoryImages} />
        <ProductionSection videos={productionVideos} />
        <FeaturedCollectionSection images={collectionImages} />
        <AboutSection image={aboutImage} />
        <AdvantagesSection />
        <GallerySection images={galleryImages} />
        <CtaSection image={ctaImage} />
        <StatisticsSection />
        <ContactFormSection />
        <ContactSection />
      </main>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
      <Footer logoImage={logoImage} />
    </>
  );
}