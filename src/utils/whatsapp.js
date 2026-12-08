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
  email: 'weddingcarrentalodisha@gmail.com',
  address: 'Wedding Car Rental, NH side, Lingipur, Bhubaneswar, Odisha 751002',
  hours: 'Mon – Sun: 8:00 AM – 10:00 PM',
  instagramHandle: 'wedding_car_rental__',
  instagramUrl: 'https://www.instagram.com/wedding_car_rental__/',
  directionsUrl:
    'https://www.google.com/maps/dir/20.2780024,85.771903/Wedding+Car+Rental,+NH+side,+Lingipur,+Bhubaneswar,+Odisha+751002/@20.2507134,85.729987,26146m/data=!3m2!1e3!4b1!4m9!4m8!1m1!4e1!1m5!1m1!1s0x3a19a17f33f263e3:0x80bae9835bb90252!2m2!1d85.8537341!2d20.2133802?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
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
