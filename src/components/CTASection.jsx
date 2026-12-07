import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function CTASection({
  eyebrow = 'Reserve Your Wedding Date',
  title = 'Ready to Arrive in Timeless Luxury?',
  subtitle = 'Chat directly with our wedding concierge on WhatsApp for instant vehicle availability, floral styling options, and custom packages.',
}) {
  return (
    <section className="py-16 sm:py-20 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl bg-[#111111] px-6 py-14 sm:px-12 sm:py-16 text-center text-white border border-[#D4A017]/40 shadow-luxury"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,160,23,0.18),transparent_55%)]" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#D4A017] mb-3">
              {eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              {title}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-gradient w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-[#111111] shadow-gold transition-all hover:brightness-105"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Book Now on WhatsApp</span>
              </a>
              <Link
                to="/cars"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#D4A017]/60 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#D4A017] hover:text-[#111111]"
              >
                <span>View Luxury Fleet</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
