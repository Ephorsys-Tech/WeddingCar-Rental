import PageBanner from '../components/PageBanner';
import ContactSection from '../components/contact/ContactSection';

export default function Contact() {
  return (
    <div>
      <PageBanner
        eyebrow="Get In Touch"
        title="Contact & Booking Inquiry"
        subtitle="Reserve your dream wedding car or request a tailored multi-vehicle quote. Our concierge is ready to assist you."
        image="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=85"
      />
      <ContactSection />
    </div>
  );
}
