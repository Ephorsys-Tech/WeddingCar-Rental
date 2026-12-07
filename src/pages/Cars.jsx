import PageBanner from '../components/PageBanner';
import CarsGallerySection from '../components/cars/CarsGallerySection';
import CTASection from '../components/CTASection';

export default function Cars() {
  return (
    <div>
      <PageBanner
        eyebrow="The Luxury Collection"
        title="Explore Our Luxury Wedding Cars"
        subtitle="Select from our immaculate fleet of flagship sedans, prestigious Rolls-Royce and Bentley models, vintage classics, and commanding SUVs—all chauffeur-driven."
        image="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=85"
      />
      <CarsGallerySection />
      <CTASection
        title="Looking for a Custom Multi-Car Wedding Fleet?"
        subtitle="Message us on WhatsApp with your wedding date and venue details, and we will curate a bespoke vehicle package for you."
      />
    </div>
  );
}
