// The facts about the business. Every page, form, link and search engine tag gets them from here.
export const BUSINESS = {
  name: 'Alexander Roofing',
  owner: 'Sean Alexander',
  phone: { label: '(951) 692-1553', href: 'tel:+19516921553', international: '+1-951-692-1553' },
  email: { label: 'info@alexanderroofing.biz', href: 'mailto:info@alexanderroofing.biz' },
  address: { city: 'Hemet', region: 'CA', country: 'US' },
  areas: ['Hemet', 'Inland Empire'],
  license: { type: 'C-39', number: '1080312', since: 2021 },
  // From the Google Business Profile, on December 30, 2026.
  rating: { score: '4.9', count: 76 },
  facebook: 'https://www.facebook.com/alexanderroofing.biz/',
  googleReviews: 'https://www.google.com/maps/search/Alexander+Roofing+Hemet+CA',
};

// Texts that more than one part of the site shows.
export const PLACE = `${BUSINESS.address.city}, ${BUSINESS.address.region}`;
export const SERVICE_AREA = 'Hemet and the Inland Empire';
export const LICENSE_HOLDER = `Licensed ${BUSINESS.license.type} roofing contractor`;
export const LICENSE_NUMBER = `CSLB ${BUSINESS.license.number}`;
