import PageBanner from '../components/PageBanner';
import ServicesGridSection from '../components/services/ServicesGridSection';
import CTASection from '../components/CTASection';

export default function Services() {
  return (
    <div>
      <PageBanner
        eyebrow="Tailored Hospitality"
        title="Our Wedding Transportation Services"
        subtitle="From red-carpet bridal arrivals to coordinated VIP guest transfers, every journey is crafted with precision and grace."
        image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85"
      />
      <ServicesGridSection />
      <CTASection
        eyebrow="Bespoke Packages"
        title="Need a Customized Wedding Itinerary?"
        subtitle="Connect with our team on WhatsApp to design a personalized schedule covering sangeet, ceremony, reception, and VIP airport pickups."
      />
    </div>
  );
}
