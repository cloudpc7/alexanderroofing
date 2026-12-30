import { BUSINESS } from './business.js';
import { EFFECTIVE_DATE } from './legal.js';

// What search engines and link previews see. "npm run build" puts it in the pages: see scripts/prerender.js.
// Node runs this file too, so it can't import pictures.
export const site = {
  // The one address search engines list. The sitemap, robots.txt, share tags and structured data all follow it.
  url: 'https://alexanderroofing.biz',
  image: '/images/og.jpg', // 1200 x 630, made by "npm run images"
  imageAlt: 'Home with a finished roof',
  themeColor: '#161616',
  locale: 'en_US',
};

const isDraft = !EFFECTIVE_DATE;

// noindex: asks search engines not to list the page, and leaves it out of the sitemap.
export const pages = {
  '/': {
    title: 'Roofer in Hemet, CA | Alexander Roofing',
    description: 'Roof repair, replacement and inspections for Hemet homes. Call Alexander Roofing at (951) 692-1553 for a free estimate.',
  },
  '/services': {
    title: 'Roofing Services in Hemet, CA | Alexander Roofing',
    description: 'Book a roof inspection, price a new roof or report a leak in Hemet and the Inland Empire. Licensed C-39 roofer. Call (951) 692-1553.',
  },
  '/privacy': {
    title: 'Privacy Policy | Alexander Roofing',
    description: 'What Alexander Roofing in Hemet, CA collects through this website, how it is used and the choices you have.',
    noindex: isDraft,
  },
  '/terms': {
    title: 'Terms and Conditions | Alexander Roofing',
    description: 'The terms that apply when you use the Alexander Roofing website, including quotes, photos and links to other sites.',
    noindex: isDraft,
  },
};

export const NOT_FOUND_TITLE = `Page not found | ${BUSINESS.name}`;

const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Structured data about the business, for the home page. It has no reviews or rating on purpose: Google doesn't show
// stars that a business gives itself.
export const getBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  name: BUSINESS.name,
  url: `${site.url}/`,
  telephone: BUSINESS.phone.international,
  address: {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.region,
    addressCountry: BUSINESS.address.country,
  },
  areaServed: BUSINESS.areas,
  sameAs: [BUSINESS.facebook],
});

// The <head> tags of one page.
export function renderHead(path) {
  const page = pages[path];
  if (!page) throw new Error(`No SEO entry for ${path}`);
  const url = site.url + path;
  const image = site.url + site.image;
  const meta = (key, name, content) => `<meta ${key}="${name}" content="${escapeHtml(content)}">`;

  return [
    `<title>${escapeHtml(page.title)}</title>`,
    meta('name', 'description', page.description),
    meta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow'),
    meta('name', 'theme-color', site.themeColor),
    `<link rel="canonical" href="${url}">`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', BUSINESS.name),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', url),
    meta('property', 'og:locale', site.locale),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', 1200),
    meta('property', 'og:image:height', 630),
    meta('property', 'og:image:alt', site.imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', image),
    path === '/' && `<script type="application/ld+json">${JSON.stringify(getBusinessSchema()).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n');
}

// The <head> tags for an address that has no page.
export const renderNotFoundHead = () => `<title>${NOT_FOUND_TITLE}</title>\n<meta name="robots" content="noindex">`;

// The pages search engines may list. Without a date of the last change: a date that is wrong is worse than none.
export function renderSitemap() {
  const addresses = Object.keys(pages).filter((path) => !pages[path].noindex);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...addresses.map((path) => `  <url><loc>${site.url}${path}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
}

export const renderRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`;
