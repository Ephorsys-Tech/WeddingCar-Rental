import { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { CARS } from '../data/cars';
import { SERVICES } from '../data/services';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  weddingDate: '',
  car: '',
  service: '',
  pickupLocation: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.weddingDate) nextErrors.weddingDate = 'Please select your wedding date.';
    if (!form.car) nextErrors.car = 'Please select a luxury vehicle.';
    if (!form.service) nextErrors.service = 'Please select a service.';
    if (!form.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'Please enter a pickup location.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppMessage = () => {
    return [
      'Hello Wedding Car Rental! I would like to book a vehicle:',
      `• Name: ${form.fullName || 'Not provided'}`,
      `• Phone: ${form.phone || 'Not provided'}`,
      `• Email: ${form.email || 'Not provided'}`,
      `• Wedding Date: ${form.weddingDate || 'Not provided'}`,
      `• Selected Car: ${form.car || 'Any Luxury Car'}`,
      `• Service: ${form.service || 'Wedding Car Rental'}`,
      `• Pickup Location: ${form.pickupLocation || 'Not provided'}`,
      form.message ? `• Notes: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      return;
    }
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      // Also open WhatsApp directly with the inquiry details as requested
      window.open(
        getWhatsAppBookingUrl({ customMessage: buildWhatsAppMessage() }),
        '_blank',
        'noopener,noreferrer'
      );
    }, 450);
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-[#FAFAF7] px-4 py-3 text-sm text-[#111111] placeholder:text-[#777777]/70 transition-colors focus:bg-white focus:outline-none ${
      errors[field]
        ? 'border-red-500 focus:border-red-500'
        : 'border-[#E8E3D5] focus:border-[#D4A017]'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white p-6 sm:p-10 luxury-card-border shadow-luxury"
    >
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A017]">
          Booking Inquiry
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mt-1">
          Reserve Your Wedding Vehicle
        </h2>
        <p className="mt-2 text-sm text-[#777777]">
          Fill in your celebration details below and submit to connect directly via WhatsApp.
        </p>
      </div>

      {status === 'error' && Object.keys(errors).length > 0 && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <span>Please review the highlighted fields before submitting your inquiry.</span>
        </div>
      )}

      {status === 'success' && (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#D4A017]/40 bg-[#FDF9EC] p-4 text-sm text-[#111111]">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B8860B] mt-0.5" />
            <div>
              <p className="font-semibold">Inquiry Prepared Successfully!</p>
              <p className="text-xs text-[#777777] mt-0.5">
                WhatsApp has been opened with your booking details. You can also reopen it below.
              </p>
            </div>
          </div>
          <a
            href={getWhatsAppBookingUrl({ customMessage: buildWhatsAppMessage() })}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#111111]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>Open WhatsApp</span>
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g. Aarav Sharma"
            className={inputClass('fullName')}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. +91 98765 43210"
            className={inputClass('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={inputClass('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        {/* Wedding Date */}
        <div>
          <label htmlFor="weddingDate" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
            Wedding Date *
          </label>
          <input
            id="weddingDate"
            name="weddingDate"
            type="date"
            value={form.weddingDate}
            onChange={handleChange}
            className={inputClass('weddingDate')}
          />
          {errors.weddingDate && (
            <p className="mt-1 text-xs text-red-600">{errors.weddingDate}</p>
          )}
        </div>

        {/* Select Car */}
        <div>
          <label htmlFor="car" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
            Select Car *
          </label>
          <select
            id="car"
            name="car"
            value={form.car}
            onChange={handleChange}
            className={inputClass('car')}
          >
            <option value="">Choose a luxury car</option>
            {CARS.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name} ({c.category})
              </option>
            ))}
          </select>
          {errors.car && <p className="mt-1 text-xs text-red-600">{errors.car}</p>}
        </div>

        {/* Select Service */}
        <div>
          <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
            Select Service *
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className={inputClass('service')}
          >
            <option value="">Choose a wedding service</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
        </div>

        {/* Pickup Location */}
        <div className="sm:col-span-2">
          <label htmlFor="pickupLocation" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
            Pickup Location *
          </label>
          <input
            id="pickupLocation"
            name="pickupLocation"
            type="text"
            value={form.pickupLocation}
            onChange={handleChange}
            placeholder="Hotel, residence, or ceremony venue address"
            className={inputClass('pickupLocation')}
          />
          {errors.pickupLocation && (
            <p className="mt-1 text-xs text-red-600">{errors.pickupLocation}</p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
            Message & Floral Preferences
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Share your ceremony timing, ribbon/floral color theme, or special requests..."
            className={inputClass('message')}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="gold-gradient inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-[#111111] shadow-gold transition-all hover:brightness-105 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>{status === 'submitting' ? 'Preparing Inquiry...' : 'Submit Inquiry'}</span>
        </button>

        <a
          href={getWhatsAppBookingUrl({ customMessage: buildWhatsAppMessage() })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#111111] px-7 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
          <span>Quick Chat on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
