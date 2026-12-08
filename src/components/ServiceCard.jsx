import { motion } from 'framer-motion';
import {
  Car,
  Crown,
  Users,
  Sparkles,
  Gift,
  ShieldCheck,
} from 'lucide-react';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const ICON_MAP = {
  Car,
  Crown,
  Users,
  Sparkles,
  Gift,
  ShieldCheck,
};

const FALLBACK_SERVICE_IMG =
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85';

export default function ServiceCard({ service, index = 0, detailed = false }) {
  const Icon = ICON_MAP[service.iconName] || Sparkles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white luxury-card-border shadow-sm transition-all duration-300 hover:shadow-luxury hover:-translate-y-1"
    >
      <div className="relative h-52 w-full overflow-hidden bg-[#1C1C1C]">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_SERVICE_IMG) {
              e.currentTarget.src = FALLBACK_SERVICE_IMG;
            }
          }}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
        <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#111111]/90 border border-[#D4A017]/60 text-[#D4A017] shadow-md">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#111111] group-hover:text-[#B8860B] transition-colors">
            {service.title}
          </h3>
          <p className="mt-3 text-sm text-[#777777] leading-relaxed">
            {detailed ? service.description : service.shortDesc}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E8E3D5]">
          <a
            href={getWhatsAppBookingUrl({ serviceName: service.title })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8860B] hover:text-[#111111] transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>Book This Service on WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
