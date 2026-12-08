import { useState, useMemo } from 'react';
import CarCard from '../CarCard';
import { CARS, CAR_CATEGORIES } from '../../data/cars';

export default function CarsGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All Cars');

  const filteredCars = useMemo(() => {
    if (selectedCategory === 'All Cars') return CARS;
    const signatureFirst = CARS.find((car) => car.id === 'audi-a4-new-look');
    const categoryCars = CARS.filter(
      (car) => car.category === selectedCategory && car.id !== 'audi-a4-new-look'
    );
    return signatureFirst ? [signatureFirst, ...categoryCars] : categoryCars;
  }, [selectedCategory]);

  return (
    <section className="py-14 sm:py-20 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {CAR_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  active
                    ? 'gold-gradient text-[#111111] shadow-gold'
                    : 'bg-white text-[#111111] border border-[#E8E3D5] hover:border-[#D4A017] hover:text-[#B8860B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Vehicle Count */}
        <div className="mb-8 flex items-center justify-between text-xs sm:text-sm text-[#777777]">
          <span>
            Showing <strong className="text-[#111111]">{filteredCars.length}</strong>{' '}
            {filteredCars.length === 1 ? 'vehicle' : 'vehicles'}
            {selectedCategory !== 'All Cars' ? ` in ${selectedCategory}` : ''}
          </span>
          <span className="hidden sm:inline text-[#B8860B] font-medium">
            Bhubaneswar (2 km) Price • Tap “Book Now” to book on WhatsApp
          </span>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCars.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
