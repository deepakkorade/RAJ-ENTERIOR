/**
 * Central site configuration for RAJ ENTERIOR.
 * Update contact numbers, studio address, WhatsApp link, and social handles here
 * to customize the entire website from a single file.
 */
export const SITE_CONFIG = {
  brandName: 'RAJ ENTERIOR',
  brandTagline: 'Architectural False Ceiling & POP Design Studio',
  establishedYear: 2012,
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  secondaryPhoneDisplay: '+91 22 4890 1122',
  whatsappNumber: '919876543210',
  whatsappDefaultMessage:
    'Hello RAJ ENTERIOR! I would like to discuss a false ceiling / POP design for my home.',
  email: 'hello@aureliaceilings.com',
  emailHref: 'mailto:hello@aureliaceilings.com',
  address: {
    line1: '402, Atelier Design Arcade, Linking Road',
    line2: 'Bandra West, Mumbai, Maharashtra 400050',
    city: 'Mumbai',
    country: 'India',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.157098762467!2d72.83232547593533!3d19.05683525257255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c93d18d71111%3A0x1111111111111111!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!in!4v1700000000000!5m2!1sen!in',
    directionsUrl: 'https://maps.google.com/?q=Bandra+West+Mumbai+400050',
  },
  workingHours: [
    { day: 'Monday – Saturday', hours: '9:30 AM – 7:30 PM' },
    { day: 'Sunday', hours: '11:00 AM – 4:00 PM (By Appointment)' },
  ],
  socials: {
    instagram: 'https://instagram.com',
    pinterest: 'https://pinterest.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
  siteUrl: 'https://aureliaceilings.com',
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: SITE_CONFIG.brandName,
  description:
    'Bespoke false ceiling, gypsum board, and Plaster of Paris (POP) ceiling design and installation studio for living rooms, halls, bedrooms, and kitchens.',
  url: SITE_CONFIG.siteUrl,
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  priceRange: '₹₹ - ₹₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE_CONFIG.address.line1,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: 'MH',
    postalCode: '400050',
    addressCountry: 'IN',
  },
  openingHours: ['Mo-Sa 09:30-19:30', 'Su 11:00-16:00'],
};
