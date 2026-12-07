import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../assets/logo.png';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Cars', to: '/cars' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-300 border-b border-[#E8E3D5]/80 ${
        scrolled ? 'shadow-lg' : 'shadow-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0 focus:outline-none"
          aria-label="Wedding Car Rental Home"
        >
          <img
            src={logo}
            alt="Wedding Car Rental"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#B8860B]'
                    : 'text-[#111111] hover:text-[#D4A017]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#D4A017] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Gold Book Now Button (WhatsApp) */}
        <div className="hidden md:flex items-center">
          <a
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-[#111111] shadow-gold transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#111111]" />
            <span>Book Now</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-[#111111] hover:bg-[#FAFAF7] hover:text-[#D4A017] transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-20 z-40 bg-black/45 backdrop-blur-xs md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed right-0 top-20 z-50 h-[calc(100vh-5rem)] w-72 max-w-[85vw] bg-white border-l border-[#E8E3D5] shadow-2xl md:hidden flex flex-col justify-between p-6"
            >
              <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#FDF9EC] text-[#B8860B] border border-[#D4A017]/30'
                          : 'text-[#111111] hover:bg-[#FAFAF7] hover:text-[#D4A017]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4A017]" />
                  </NavLink>
                ))}
              </nav>

              <div className="pt-6 border-t border-[#E8E3D5]">
                <a
                  href={getWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="gold-gradient w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[#111111] shadow-gold"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#111111]" />
                  <span>Book Now on WhatsApp</span>
                </a>
                <p className="mt-3 text-center text-xs text-[#777777]">
                  Instant availability & chauffeur quotes
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
