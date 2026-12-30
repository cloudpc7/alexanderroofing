import contactIcon from '../assets/icons/contact.svg';
import reviewsIcon from '../assets/icons/reviews.svg';
import servicesIcon from '../assets/icons/services.svg';

export const HOME_PATH = '/';
export const SERVICES_PATH = '/services';
export const PRIVACY_PATH = '/privacy';
export const TERMS_PATH = '/terms';

// The ids of sections, for links such as /#reviews: see docs/sitemap.md.
export const SECTION = {
  services: 'services',
  work: 'work',
  reviews: 'reviews',
  faq: 'faq',
  contact: 'contact',
  choose: 'choose-a-service',
};

const homeSection = (id) => `${HOME_PATH}#${id}`;

export const QUOTE_LINK = { to: homeSection(SECTION.contact), label: 'Get a quote' };
export const CHOOSE_SERVICE_PATH = `${SERVICES_PATH}#${SECTION.choose}`;

const SERVICES_LINK = { to: SERVICES_PATH, label: 'Services' };
const REVIEWS_LINK = { to: homeSection(SECTION.reviews), label: 'Reviews' };
const CONTACT_LINK = { to: homeSection(SECTION.contact), label: 'Contact' };

// The header and the phone menu. A link lights up while its section is on screen.
export const NAV_LINKS = [
  { ...SERVICES_LINK, icon: servicesIcon, section: SECTION.services },
  { ...REVIEWS_LINK, icon: reviewsIcon, section: SECTION.reviews },
  { ...CONTACT_LINK, icon: contactIcon, section: SECTION.contact },
];

// The footer.
export const EXPLORE_LINKS = [
  SERVICES_LINK,
  { to: homeSection(SECTION.work), label: 'Recent work' },
  REVIEWS_LINK,
  { to: homeSection(SECTION.faq), label: 'FAQ' },
  CONTACT_LINK,
];
export const LEGAL_LINKS = [
  { to: PRIVACY_PATH, label: 'Privacy Policy' },
  { to: TERMS_PATH, label: 'Terms and Conditions' },
];

// The pages with a call bar on phones, and where its "Get a quote" goes.
export const CALL_BAR_LINKS = {
  [HOME_PATH]: QUOTE_LINK.to,
  [SERVICES_PATH]: CHOOSE_SERVICE_PATH,
};
