import SectionHeading from '../SectionHeading';
import ServiceCard from '../ServiceCard';
import { SERVICES } from '../../data/services';

export default function ServicesGridSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Offer"
          title="Complete Luxury Wedding Mobility"
          subtitle="Choose an individual service or combine multiple offerings into a seamless multi-day wedding package."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              detailed
            />
          ))}
        </div>
      </div>
    </section>
  );
}
