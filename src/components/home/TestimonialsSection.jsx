import SectionHeading from '../SectionHeading';
import TestimonialCard from '../TestimonialCard';
import { TESTIMONIALS } from '../../data/testimonials';

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-[#E8E3D5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Cherished Memories"
          title="Words From Happy Couples"
          subtitle="Hear from couples who trusted us with their grand wedding arrival."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
