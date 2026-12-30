import { BUSINESS } from '../constants/business.js';
import { getBusinessSchema, pages, renderHead, renderRobots, renderSitemap, site } from '../constants/seo.js';

const PAGES = Object.entries(pages);
const LISTED = PAGES.filter(([, { noindex }]) => !noindex);

const parse = (path) => new DOMParser().parseFromString(renderHead(path), 'text/html');
// The tags of a page as { name: content }.
function getTags(path) {
  const head = parse(path);
  const tags = [...head.querySelectorAll('meta')].map((tag) => [tag.getAttribute('name') ?? tag.getAttribute('property'), tag.content]);
  return { ...Object.fromEntries(tags), canonical: head.querySelector('link[rel="canonical"]').getAttribute('href') };
}

test('the home page has the title and description from the SEO plan', () => {
  expect(pages['/']).toEqual({
    title: 'Roofer in Hemet, CA | Alexander Roofing',
    description: 'Roof repair, replacement and inspections for Hemet homes. Call Alexander Roofing at (951) 692-1553 for a free estimate.',
  });
});

test.each(LISTED)('%s has a title and description that fit in a search result, and says where the business is', (path, { title, description }) => {
  expect(title.length).toBeLessThanOrEqual(60);
  expect(description.length).toBeGreaterThanOrEqual(110);
  expect(description.length).toBeLessThanOrEqual(160);
  expect(title).toContain('Hemet, CA');
  expect(description).toContain(BUSINESS.phone.label);
});

test('no two pages have the same title or description', () => {
  for (const field of ['title', 'description']) expect(new Set(PAGES.map(([, page]) => page[field])).size).toBe(PAGES.length);
});

test.each(PAGES)('%s has one address, and the same words when it is shared as in a search result', (path, { title, description, noindex }) => {
  const tags = getTags(path);
  for (const name of ['og:title', 'twitter:title']) expect(tags[name]).toBe(title);
  for (const name of ['description', 'og:description', 'twitter:description']) expect(tags[name]).toBe(description);
  for (const name of ['og:image', 'twitter:image']) expect(tags[name]).toBe('https://alexanderroofing.biz/images/og.jpg');
  for (const name of ['canonical', 'og:url']) expect(tags[name]).toBe(site.url + path);
  expect(tags.robots).toBe(noindex ? 'noindex, follow' : 'index, follow');
});

test('search engines get a list of the pages they may show, and of no others', () => {
  const addresses = [...renderSitemap().matchAll(/<loc>(.*?)<\/loc>/g)].map(([, address]) => address);
  expect(addresses).toEqual(LISTED.map(([path]) => site.url + path));
  expect(renderRobots()).toBe('User-agent: *\nAllow: /\n\nSitemap: https://alexanderroofing.biz/sitemap.xml\n');
});

// Word for word from the SEO plan. It has no reviews or rating: Google doesn't show stars that a business gives itself.
test('only the home page has the structured data from the SEO plan', () => {
  expect(getBusinessSchema()).toEqual({
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    name: 'Alexander Roofing',
    url: 'https://alexanderroofing.biz/',
    telephone: '+1-951-692-1553',
    address: { '@type': 'PostalAddress', addressLocality: 'Hemet', addressRegion: 'CA', addressCountry: 'US' },
    areaServed: ['Hemet', 'Inland Empire'],
    sameAs: ['https://www.facebook.com/alexanderroofing.biz/'],
  });
  const getData = (path) => parse(path).querySelector('script[type="application/ld+json"]');
  expect(JSON.parse(getData('/').textContent)).toEqual(getBusinessSchema());
  for (const [path] of PAGES) if (path !== '/') expect(getData(path)).toBeNull();
});
