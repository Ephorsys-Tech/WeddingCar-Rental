import HeroSection from '../components/HeroSection';
import FeaturedCarsSection from '../components/home/FeaturedCarsSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import WeddingServicesSection from '../components/home/WeddingServicesSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedCarsSection />
      <WhyChooseUsSection />
      <WeddingServicesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
