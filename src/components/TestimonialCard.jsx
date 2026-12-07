import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="flex flex-col justify-between rounded-2xl bg-white p-7 luxury-card-border shadow-sm transition-all duration-300 hover:shadow-luxury"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: testimonial.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-4 w-4 fill-[#D4A017] text-[#D4A017]"
              />
            ))}
          </div>
          <Quote className="h-6 w-6 text-[#D4A017]/35" />
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#111111]/85 italic">
          “{testimonial.quote}”
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E8E3D5]">
        <p className="font-serif text-base font-semibold text-[#111111]">
          {testimonial.couple}
        </p>
        <p className="text-xs text-[#777777] mt-0.5">
          {testimonial.event} • <span className="text-[#B8860B]">{testimonial.vehicle}</span>
        </p>
      </div>
    </motion.div>
  );
}
