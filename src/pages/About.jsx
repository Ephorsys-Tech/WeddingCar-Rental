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
      />
      <BrandStorySection />
      <MissionVisionSection />
      <TrustHighlightsSection />
      <CTASection />
    </div>
  );
}
