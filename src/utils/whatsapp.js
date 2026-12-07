/**
 * Centralized WhatsApp & Business Contact Configuration
 * Replace WHATSAPP_NUMBER (digits only, with country code, no '+' or spaces)
 * and placeholder contact details with your real business information.
 */
export const WHATSAPP_NUMBER = '918249449611';

export const BUSINESS_CONTACT = {
  brandName: 'Wedding Car Rental',
  tagline: 'Your Special Day, Our Premium Service',
  phoneDisplay: '+91 82494 49611',
  phoneHref: 'tel:+918249449611',
  email: 'bookings@weddingcarrental.example',
  address: '120 Royal Heritage Avenue, Luxury Auto Plaza, Suite 400',
  hours: 'Mon – Sun: 8:00 AM – 10:00 PM',
};

/**
 * Generates a direct WhatsApp click-to-chat URL with a pre-filled booking message.
 */
export function getWhatsAppBookingUrl({ carName, serviceName, customMessage } = {}) {
  let message =
    'Hello Wedding Car Rental! I would like to inquire about booking a luxury wedding car for my special day.';

  if (customMessage) {
    message = customMessage;
  } else if (carName && serviceName) {
    message = `Hello Wedding Car Rental! I would like to book the *${carName}* for *${serviceName}*. Please share availability and pricing.`;
  } else if (carName) {
    message = `Hello Wedding Car Rental! I would like to book the *${carName}* for my wedding. Please share availability and package details.`;
  } else if (serviceName) {
    message = `Hello Wedding Car Rental! I am interested in your *${serviceName}* service. Please share available cars and pricing.`;
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens WhatsApp in a new tab with the generated booking message.
 */
export function openWhatsAppBooking(options = {}) {
  const url = getWhatsAppBookingUrl(options);
  window.open(url, '_blank', 'noopener,noreferrer');
}
