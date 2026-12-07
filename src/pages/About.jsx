import PageBanner from '../components/PageBanner';
import BrandStorySection from '../components/about/BrandStorySection';
import MissionVisionSection from '../components/about/MissionVisionSection';
import TrustHighlightsSection from '../components/about/TrustHighlightsSection';
import CTASection from '../components/CTASection';

export default function About() {
  return (
    <div>
      <PageBanner
        eyebrow="Our Heritage & Promise"
        title="About Wedding Car Rental"
        subtitle="Crafting unforgettable luxury arrivals with timeless vehicles, courteous chauffeurs, and bespoke wedding hospitality."
        image="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85"
      />
      <BrandStorySection />
      <MissionVisionSection />
      <TrustHighlightsSection />
      <CTASection />
    </div>
  );
}
