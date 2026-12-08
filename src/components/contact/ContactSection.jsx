import { Phone, Mail, MapPin, Clock, Navigation } from 'lucide-react';
import ContactForm from '../ContactForm';
import { BUSINESS_CONTACT, getWhatsAppBookingUrl } from '../../utils/whatsapp';
import WhatsAppIcon from '../WhatsAppIcon';

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: 'Phone Concierge',
    value: BUSINESS_CONTACT.phoneDisplay,
    href: BUSINESS_CONTACT.phoneHref,
    note: 'Call for immediate assistance',
  },
  {
    icon: Mail,
    title: 'Email Inquiries',
    value: BUSINESS_CONTACT.email,
    href: `mailto:${BUSINESS_CONTACT.email}`,
    note: 'We reply within a few hours',
  },
  {
    icon: MapPin,
    title: 'Showroom Address',
    value: BUSINESS_CONTACT.address,
    href: null,
    note: 'Private fleet viewings by appointment',
    actionLabel: 'Get Directions',
    actionHref: BUSINESS_CONTACT.directionsUrl,
  },
  {
    icon: Clock,
    title: 'Service Hours',
    value: BUSINESS_CONTACT.hours,
    href: null,
    note: '24/7 support on active wedding days',
  },
];

export default function ContactSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Contact Info Cards + WhatsApp */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#111111] p-7 text-white border border-[#D4A017]/40 shadow-luxury">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A017]">
                Instant Booking
              </span>
              <h2 className="font-serif text-2xl font-semibold mt-2">
                Prefer Direct WhatsApp?
              </h2>
              <p className="mt-2.5 text-sm text-neutral-300 leading-relaxed">
                Click below to chat directly with our wedding car specialist on WhatsApp
                for instant availability, photos, and pricing.
              </p>
              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 gold-gradient w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[#111111] shadow-gold transition-all hover:brightness-105"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat & Book on WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {CONTACT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl bg-white p-5 luxury-card-border shadow-sm flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF9EC] border border-[#D4A017]/35 text-[#B8860B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                        {card.title}
                      </p>
                      {card.href ? (
                        <a
                          href={card.href}
                          className="mt-1 block text-sm sm:text-base font-semibold text-[#111111] hover:text-[#B8860B] transition-colors break-all"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm sm:text-base font-semibold text-[#111111]">
                          {card.value}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-[#777777]">{card.note}</p>
                      {card.actionHref && (
                        <a
                          href={card.actionHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4A017] bg-[#FDF9EC] px-4 py-1.5 text-xs font-semibold text-[#B8860B] transition-colors hover:bg-[#D4A017] hover:text-[#111111]"
                        >
                          <Navigation className="h-3.5 w-3.5" />
                          <span>{card.actionLabel}</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

//dhdh