import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, Clock } from 'lucide-react';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';
import heroCarImg from '../assets/cars/audi-a4-sunset.jpg';

export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] flex items-center bg-[#111111] text-white overflow-hidden">
      {/* Full-Width Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroCarImg}
          alt="Decorated luxury Audi wedding car at sunset"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/80 to-[#111111]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/40" />
      </div>

      {/* Subtle Gold Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4A017] to-transparent opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4A017]/40 bg-[#111111]/70 px-4 py-1.5 backdrop-blur-sm mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4A017]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F3E5AB]">
              Your Special Day, Our Premium Service
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.12] tracking-tight text-white"
          >
            Make Your Special Day{' '}
            <span className="gold-text-gradient italic font-medium">
              Truly Unforgettable
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-neutral-300 leading-relaxed max-w-2xl"
          >
            Arrive in elegance. Celebrate in style. Experience premium wedding car rental
            services.
          </motion.p>

          {/* Two CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Link
              to="/cars"
              className="gold-gradient inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold text-[#111111] shadow-gold transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5"
            >
              <span>Explore Our Cars</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D4A017]/70 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-[#D4A017] hover:text-[#111111] hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>Book Your Car</span>
            </a>
          </motion.div>

          {/* Luxury Trust Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#D4A017] shrink-0" />
              <span className="text-xs sm:text-sm text-neutral-300">
                White-Glove Chauffeurs
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-[#D4A017] shrink-0" />
              <span className="text-xs sm:text-sm text-neutral-300">
                Custom Floral Styling
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-[#D4A017] shrink-0" />
              <span className="text-xs sm:text-sm text-neutral-300">
                Guaranteed Punctuality
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
