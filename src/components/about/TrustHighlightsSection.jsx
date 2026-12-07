import { motion } from 'framer-motion';
import { Award, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Impeccable Safety & Maintenance',
    desc: 'Every vehicle undergoes a rigorous multi-point mechanical and detailing inspection before your wedding day.',
  },
  {
    icon: Clock,
    title: 'Zero-Stress Punctuality',
    desc: 'Route reconnaissance, traffic buffers, and early arrival ensure every ceremony milestone runs on time.',
  },
  {
    icon: Sparkles,
    title: 'Bespoke Wedding Styling',
    desc: 'Coordinated satin ribbons, fresh white rose bouquets, and spotless interiors tailored to your palette.',
  },
  {
    icon: Award,
    title: 'Dedicated Wedding Concierge',
    desc: 'Direct WhatsApp coordination with a specialist who aligns with your planner and photography team.',
  },
];

export default function TrustHighlightsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Service Excellence"
          title="Why Customers Trust Us"
          subtitle="Every wedding is once-in-a-lifetime. Our standards reflect the importance of your day."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl bg-white p-7 luxury-card-border shadow-sm hover:shadow-luxury transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF9EC] border border-[#D4A017]/40 text-[#B8860B] mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#111111]">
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
