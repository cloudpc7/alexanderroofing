import { expectNoA11yViolations, renderSite, screen } from '@test-utils';
import { PRIVACY, TERMS } from '../constants/legal.js';

test.each([['/privacy', PRIVACY], ['/terms', TERMS]])('%s has its texts, a way back and no menu', async (route, { title, sections }) => {
  const { container } = renderSite(route);
  expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  for (const section of sections) expect(screen.getByRole('heading', { level: 2, name: section.title })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  expect(screen.queryByRole('button', { name: 'Open menu' })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Get a quote' })).not.toBeInTheDocument();
  await expectNoA11yViolations(container);
});

test('an address without a page says so and helps the visitor on', async () => {
  const { container } = renderSite('/roof-repair');
  expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Get a quote' })).toHaveAttribute('href', '/#contact');
  expect(document.title).toBe('Page not found | Alexander Roofing');
  await expectNoA11yViolations(container);
});

test('every link to a section goes to one that exists', () => {
  const { container: home } = renderSite('/');
  const { container: services } = renderSite('/services');
  const links = [...home.querySelectorAll('a[href*="#"]'), ...services.querySelectorAll('a[href*="#"]')];
  const paths = { '/': home, '/services': services };
  expect(links.length).toBeGreaterThan(10);
  for (const link of links) {
    const [path, id] = link.getAttribute('href').split('#');
    if (path) expect(paths[path].querySelector(`#${id}`)).not.toBeNull();
  }
});
