import { motion } from 'framer-motion';
import { Users, Sparkles } from 'lucide-react';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const FALLBACK_CAR_IMG =
  'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85';

export default function CarCard({ car, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white luxury-card-border shadow-sm transition-all duration-300 hover:shadow-luxury hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-[#1C1C1C]">
        <img
          src={car.image}
          alt={car.name}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: car.imagePosition || 'center' }}
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_CAR_IMG) {
              e.currentTarget.src = FALLBACK_CAR_IMG;
            }
          }}
          className="h-full w-full object-cover contrast-[1.04] saturate-[1.06] brightness-[1.02] transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-[#111111]/85 border border-[#D4A017]/50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F3E5AB] backdrop-blur-sm">
          {car.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#111111] group-hover:text-[#B8860B] transition-colors">
              {car.name}
            </h3>
          </div>

          <p className="mt-2.5 text-sm text-[#777777] leading-relaxed">
            {car.description}
          </p>

          {car.highlights && car.highlights.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {car.highlights.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-[#FAFAF7] border border-[#E8E3D5] px-2.5 py-1 text-[11px] font-medium text-[#111111]"
                >
                  <Sparkles className="h-3 w-3 text-[#D4A017]" />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Price Row */}
        {car.price && (
          <div className="mt-5 flex items-center justify-between rounded-xl bg-[#FDF9EC] border border-[#D4A017]/30 px-4 py-2.5">
            <span className="font-serif text-xl font-bold text-[#111111]">
              {car.price}
            </span>
            {car.priceNote && (
              <span className="text-xs font-medium text-[#777777]">
                {car.priceNote}
              </span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-[#E8E3D5] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#111111]">
            <Users className="h-4 w-4 text-[#D4A017]" />
            <span>{car.passengers} Passengers</span>
          </div>

          <a
            href={getWhatsAppBookingUrl({ carName: car.name })}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#111111] shadow-gold transition-all duration-300 hover:brightness-105"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Book Now</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
