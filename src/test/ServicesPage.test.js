import { expectNoA11yViolations, renderSite, screen, within } from '@test-utils';

const getRegion = (name) => within(screen.getByRole('region', { name }));

test('its forms open and close, and the page has no accessibility problems', async () => {
  const { user, container } = renderSite('/services');
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  const leak = screen.getByRole('button', { name: 'Report a leak' });
  expect(leak).toHaveAttribute('aria-expanded', 'false');
  await user.click(leak);
  expect(getRegion('Stop the leak').getByRole('button', { name: 'Fix my leak' })).toBeInTheDocument();
  await expectNoA11yViolations(container);
  await user.click(leak);
  expect(screen.queryByRole('button', { name: 'Fix my leak' })).not.toBeInTheDocument();
});

test('the yellow band opens the form of a service, also after it was closed', async () => {
  const { user } = renderSite('/services');
  const link = within(screen.getByRole('navigation', { name: 'Choose a service' })).getByRole('link', { name: 'Replacement' });
  const form = screen.getByRole('button', { name: 'Request a price' });
  await user.click(link);
  expect(form).toHaveAttribute('aria-expanded', 'true');
  await user.click(form);
  expect(form).toHaveAttribute('aria-expanded', 'false');
  await user.click(link);
  expect(form).toHaveAttribute('aria-expanded', 'true');
});

test('what someone typed in one form is already in the next', async () => {
  const { user } = renderSite('/services#repair');
  await user.type(getRegion('Stop the leak').getByLabelText('Name'), 'Ana Diaz');
  await user.click(screen.getByRole('button', { name: 'Book an inspection' }));
  expect(getRegion('Book a roof inspection').getByLabelText('Name')).toHaveValue('Ana Diaz');
});
