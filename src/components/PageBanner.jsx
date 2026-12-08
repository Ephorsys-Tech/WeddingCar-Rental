import { motion } from 'framer-motion';
import defaultBannerImg from '../assets/cars/audi-a4-sunset.jpg';

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  image = defaultBannerImg,
}) {
  return (
    <section className="relative bg-[#111111] text-white py-20 sm:py-24 overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/55 via-[#111111]/45 to-[#111111]/75" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A017] mb-3"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-tight"
        >
          {title}
        </motion.h1>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4A017]" />
          <span className="h-2 w-2 rotate-45 bg-[#D4A017]" />
          <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4A017]" />
        </div>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
