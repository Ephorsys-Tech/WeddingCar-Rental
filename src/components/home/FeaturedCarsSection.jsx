import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import CarCard from '../CarCard';
import { CARS } from '../../data/cars';

export default function FeaturedCarsSection() {
  const featuredCars = CARS.filter((c) => c.featured).slice(0, 6);

  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Signature Fleet"
          title="Featured Luxury Wedding Cars"
          subtitle="From flagship Audi, BMW, and Jaguar sedans to Land Rover SUVs and vintage open cars, every vehicle is tailored for grand wedding entrances."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredCars.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/cars"
            className="inline-flex items-center gap-2 rounded-full border border-[#111111] px-8 py-3.5 text-sm font-semibold text-[#111111] transition-all duration-300 hover:bg-[#111111] hover:text-white"
          >
            <span>View Full Luxury Fleet</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
