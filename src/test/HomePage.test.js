import { expectNoA11yViolations, renderSite, screen, within } from '@test-utils';
import { FAQ, REVIEWS, WORK } from '../constants/home.js';

test('has one main heading, a heading for each section and no accessibility problems', async () => {
  const { container } = renderSite('/');
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('New roof. No more leaks.');
  const main = within(screen.getByRole('main'));
  expect(main.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)).toEqual([
    'Roofing that protects your home', 'Recent roofs near you', 'From leak to dry in four steps', 'Homeowners who stayed dry',
    'Where we work', 'Frequently asked questions', 'Get your roof price',
  ]);
  for (const { question } of FAQ.items) expect(main.getByRole('heading', { name: question })).toBeInTheDocument();
  for (const { name } of REVIEWS.items) expect(main.getByText(new RegExp(name))).toBeInTheDocument();
  await expectNoA11yViolations(container);
});

test('describes its photos, and shows the license and the phone number', () => {
  renderSite('/');
  for (const { alt } of WORK.photos) expect(screen.getByRole('img', { name: alt })).toHaveAttribute('loading', 'lazy');
  expect(screen.getByRole('img', { name: 'Home with a finished roof' })).toHaveAttribute('fetchpriority', 'high');
  expect(screen.getAllByText(/CSLB 1080312/).length).toBeGreaterThan(0);
  for (const link of screen.getAllByRole('link', { name: /951/ })) expect(link).toHaveAttribute('href', 'tel:+19516921553');
});

test.each([
  ['Fix my leak', 'Report a leak'],
  ['Price a new roof', 'Request a price'],
  ['Book an inspection', 'Book an inspection'],
])('"%s" goes to that service and opens its form', async (link, form) => {
  const { user } = renderSite('/');
  await user.click(screen.getByRole('link', { name: link }));
  expect(screen.getByRole('button', { name: form })).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getAllByLabelText('Name')).toHaveLength(1);
});
