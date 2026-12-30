import { renderSite, screen, scrollToSection, within } from '@test-utils';

const getMenu = () => screen.queryByRole('navigation', { name: 'Menu' });
const getBarLink = (name) => within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name });

test('the phone menu opens, and Escape closes it and gives the focus back', async () => {
  const { user } = renderSite('/');
  expect(getMenu()).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Open menu' }));
  expect(within(getMenu()).getAllByRole('link').map((link) => link.textContent)).toEqual(['Services', 'Reviews', 'Contact']);
  expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');

  await user.keyboard('{Escape}');
  expect(getMenu()).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus();
});

test('choosing a link closes the menu and moves the focus to that section', async () => {
  const { user } = renderSite('/services');
  await user.click(screen.getByRole('button', { name: 'Open menu' }));
  await user.click(within(getMenu()).getByRole('link', { name: 'Reviews' }));
  expect(getMenu()).not.toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Homeowners who stayed dry' })).toHaveFocus();
});

test('a link lights up while its section is on screen', () => {
  renderSite('/');
  expect(getBarLink('Reviews')).not.toHaveAttribute('aria-current');
  scrollToSection('reviews');
  expect(getBarLink('Reviews')).toHaveAttribute('aria-current', 'location');
  scrollToSection('contact');
  scrollToSection('reviews', false); // The one before can report last.
  expect(getBarLink('Reviews')).not.toHaveAttribute('aria-current');
  expect(getBarLink('Contact')).toHaveAttribute('aria-current', 'location');
});

test.each(['/services', '/services/'])('Services is the current page at %s, which also has the call bar', (route) => {
  renderSite(route);
  expect(getBarLink('Services')).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Get a quote' })).toHaveAttribute('href', '/services#choose-a-service');
});
