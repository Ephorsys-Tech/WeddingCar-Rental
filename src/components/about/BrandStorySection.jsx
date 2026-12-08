import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function BrandStorySection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl shadow-luxury luxury-card-border">
              <img
                src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85"
                alt="White luxury wedding car"
                loading="lazy"
                decoding="async"
                className="h-[380px] sm:h-[460px] w-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 rounded-2xl bg-[#111111] border border-[#D4A017]/50 px-6 py-5 text-white shadow-luxury">
              <p className="font-serif text-3xl font-semibold text-[#D4A017]">100%</p>
              <p className="text-xs uppercase tracking-wider text-neutral-300 mt-1">
                Chauffeur-Driven Luxury
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="space-y-6"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A017]">
              Our Brand Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] leading-tight">
              Where Luxury Automotive Craft Meets Wedding Elegance
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              Born from a passion for extraordinary automobiles and memorable celebrations,
              Wedding Car Rental was founded with a singular purpose: to elevate every
              couple’s arrival into an iconic moment.
            </p>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              Who we are is simple—we are a dedicated team of automotive specialists and
              wedding hospitality professionals. From the moment your vehicle is polished
              and dressed in fresh florals to the moment your chauffeur opens the door,
              every detail is handled with quiet grace.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                'Handpicked fleet of flagship sedans, vintage classics, and luxury SUVs',
                'Formally dressed chauffeurs trained in bridal & VIP etiquette',
                'Instant booking and personalized support via WhatsApp',
              ].map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-[#111111]">
                  <CheckCircle2 className="h-4 w-4 text-[#D4A017] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
