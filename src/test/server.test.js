/** @jest-environment node */
// "npm run build" makes the text of each page without a browser, so this runs without one too.
import { pages } from '../constants/seo.js';
import { render } from '../entry-server.jsx';

test.each(Object.keys(pages))('%s has its text and links before any script runs', (path) => {
  const html = render(path);
  expect(html.match(/<h1/g)).toHaveLength(1);
  expect(html).not.toContain('Page not found');
  expect(html).toContain('href="tel:+19516921553"');
  expect(html).toContain('CSLB 1080312');
  expect(html).not.toMatch(/opacity:\s*0[;"]/); // Nothing waits for a script to be shown.
});

test('a page never contains the year it was built in', () => {
  jest.useFakeTimers({ now: new Date('2027-01-04T18:30:00Z') });
  const before = render('/');
  jest.setSystemTime(new Date('2031-02-28T18:30:00Z'));
  expect(render('/')).toBe(before);
  jest.useRealTimers();
});
