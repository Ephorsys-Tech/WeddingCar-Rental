import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={getWhatsAppBookingUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat and book on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#111111] border border-[#D4A017]/50 px-4 py-3 text-white shadow-luxury transition-all duration-300 hover:bg-[#D4A017] hover:text-[#111111] hover:shadow-gold hover:-translate-y-0.5"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <WhatsAppIcon className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">
        Book on WhatsApp
      </span>
    </a>
  );
}

export default function WhatsAppButton({
  carName,
  serviceName,
  customMessage,
  label = 'Book Now',
  variant = 'gold',
  className = '',
}) {
  const href = getWhatsAppBookingUrl({ carName, serviceName, customMessage });

  const variants = {
    gold: 'gold-gradient text-[#111111] font-semibold shadow-gold hover:brightness-105',
    dark: 'bg-[#111111] text-white border border-[#D4A017]/40 hover:bg-[#D4A017] hover:text-[#111111]',
    outline:
      'border border-[#D4A017] text-[#D4A017] hover:bg-[#D4A017] hover:text-[#111111]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-all duration-300 ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
