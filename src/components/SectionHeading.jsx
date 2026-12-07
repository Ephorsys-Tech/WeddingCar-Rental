import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} mb-12`}
    >
      {eyebrow && (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A017] mb-3">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-tight ${
          light ? 'text-white' : 'text-[#111111]'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 flex items-center gap-2 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4A017]" />
        <span className="h-2 w-2 rotate-45 bg-[#D4A017]" />
        <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4A017]" />
      </div>
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            light ? 'text-neutral-300' : 'text-[#777777]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
