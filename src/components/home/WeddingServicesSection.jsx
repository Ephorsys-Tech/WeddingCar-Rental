import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import ServiceCard from '../ServiceCard';
import { SERVICES } from '../../data/services';

export default function WeddingServicesSection() {
  const featuredServices = SERVICES.slice(0, 3);

  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Bespoke Hospitality"
          title="Our Wedding Services"
          subtitle="Thoughtfully coordinated wedding transportation for the bride, groom, families, and honored guests."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featuredServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4A017] px-8 py-3.5 text-sm font-semibold text-[#B8860B] transition-all duration-300 hover:bg-[#D4A017] hover:text-[#111111]"
          >
            <span>Explore All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
