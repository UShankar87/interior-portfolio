export const STUDIO_CONFIG = {
  name: 'Deccan Atelier',
  tagline: 'Warm, climate-conscious interiors crafted for Bangalore homes & studios.',
  city: 'Bangalore, Karnataka',
  address: '100 Feet Road, Indiranagar, Bengaluru 560038',
  email: 'hello@deccanatelier.in',
  phoneDisplay: '+91 98450 00000',
  // Digits only with country code for WhatsApp click-to-chat (91 for India)
  whatsappNumber: '919845000000',
  instagramHandle: '@deccanatelier.blr',
  // Optional: get a free key at https://web3forms.com to receive contact form submissions by email (₹0/month).
  // Leave empty to automatically route form submissions via WhatsApp / Email client.
  web3formsAccessKey: '',
  serviceAreas: [
    'Indiranagar',
    'Koramangala',
    'Whitefield',
    'Jayanagar',
    'Sadashivanagar',
    'Hebbal & Yelahanka',
    'HSR Layout',
    'Sarjapur Road',
  ],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    `Hi ${STUDIO_CONFIG.name}, I'm looking for interior design services in Bangalore and would like to schedule a consultation.`;
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
