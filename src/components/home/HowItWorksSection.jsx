import { motion } from 'framer-motion';
import { CarFront, CalendarCheck, HeartHandshake } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: CarFront,
    title: 'Choose Your Dream Car',
    desc: 'Browse our curated fleet of luxury sedans, vintage classics, and SUVs to match your wedding style.',
  },
  {
    step: '02',
    icon: CalendarCheck,
    title: 'Book Instantly on WhatsApp',
    desc: 'Tap Book Now on any vehicle or service to confirm your wedding date, pickup point, and floral theme.',
  },
  {
    step: '03',
    icon: HeartHandshake,
    title: 'Arrive in Elegance',
    desc: 'Your uniformed chauffeur arrives early in a spotless, decorated luxury car ready for your grand entrance.',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Effortless Experience"
          title="How It Works"
          subtitle="Reserve your luxury wedding car in three simple steps."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HOW_IT_WORKS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative rounded-2xl bg-[#1C1C1C] border border-[#D4A017]/25 p-8"
              >
                <span className="font-serif text-4xl font-semibold text-[#D4A017]/30">
                  {item.step}
                </span>
                <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4A017]/15 text-[#D4A017]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-neutral-400 leading-relaxed">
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
