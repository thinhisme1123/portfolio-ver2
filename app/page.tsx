import { HeroUniversal } from "@/components/blocks/hero-universal";
import { ServicesSection } from "@/components/blocks/services-section";
import { WorksGallery } from "@/components/blocks/works-gallery";
import { TestimonialCarousel } from "@/components/blocks/testimonial-carousel";
import { ContactUniversal } from "@/components/blocks/contact-universal";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col font-sans">
      <HeroUniversal />
      <ServicesSection />
      <WorksGallery />
      <TestimonialCarousel />
      <ContactUniversal />
    </main>
  );
}
