import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Clock, Award } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const WHY_CHOOSE_US = [
  {
    icon: ShieldCheck,
    title: 'White-Glove Chauffeurs',
    desc: 'Formally attired, background-verified chauffeurs trained in wedding etiquette and red-carpet timing.',
  },
  {
    icon: Sparkles,
    title: 'Showroom Perfection',
    desc: 'Every vehicle is hand-detailed, sanitized, and adorned with bespoke ribbons or fresh floral accents.',
  },
  {
    icon: Clock,
    title: 'Guaranteed Punctuality',
    desc: 'Our chauffeurs arrive 30 minutes ahead of schedule so your ceremony timeline stays completely stress-free.',
  },
  {
    icon: Award,
    title: 'Curated Luxury Fleet',
    desc: 'Handpicked Rolls-Royce, Mercedes-Benz, Bentley, Range Rover, and restored vintage classics.',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-[#E8E3D5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Gold Standard"
          title="Why Couples Choose Us"
          subtitle="We combine the poise of a luxury automotive concierge with the warmth and precision your wedding day deserves."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl bg-[#FAFAF7] p-7 luxury-card-border transition-all duration-300 hover:shadow-luxury hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#111111] text-[#D4A017] mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#777777] leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
