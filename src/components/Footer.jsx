import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import logo from '../assets/logo.png';
import { BUSINESS_CONTACT, getWhatsAppBookingUrl } from '../utils/whatsapp';
import { SERVICES } from '../data/services';
import WhatsAppIcon from './WhatsAppIcon';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Luxury Fleet', to: '/cars' },
  { label: 'Our Services', to: '/services' },
  { label: 'Contact & Booking', to: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-white border-t border-[#D4A017]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link to="/" className="inline-block rounded-xl bg-white px-3.5 py-2 shadow-sm">
              <img
                src={logo}
                alt="Wedding Car Rental"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              {BUSINESS_CONTACT.tagline}. Chauffeur-driven luxury, vintage, and executive
              wedding vehicles crafted to make every arrival unforgettable.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A017]/40 text-[#D4A017] transition-colors hover:bg-[#D4A017] hover:text-[#111111]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @wedding_car_rental__"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A017]/40 text-[#D4A017] transition-colors hover:bg-[#D4A017] hover:text-[#111111]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A017]/40 text-[#D4A017] transition-colors hover:bg-[#D4A017] hover:text-[#111111]"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-neutral-400 hover:text-[#D4A017] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#D4A017]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-sm text-neutral-400 hover:text-[#D4A017] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#D4A017]" />
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Placeholders */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="hover:text-[#D4A017] transition-colors"
                >
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${BUSINESS_CONTACT.email}`}
                  className="hover:text-[#D4A017] transition-colors break-all"
                >
                  {BUSINESS_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONTACT.address}</span>
              </li>
            </ul>
            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 gold-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#111111] shadow-gold hover:brightness-105 transition-all"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="text-neutral-400">
            Developed by{' '}
            <a
              href="https://www.ephorsys.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#D4A017] hover:underline"
            >
              Ephorsys Private Ltd
            </a>
          </p>
          <p>
            © {year} {BUSINESS_CONTACT.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
