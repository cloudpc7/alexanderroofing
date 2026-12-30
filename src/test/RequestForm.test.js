import { expectNoA11yViolations, renderWithProviders, screen, waitFor } from '@test-utils';
import RequestForm from '../components/RequestForm.jsx';
import { SERVICE_FIELDS } from '../constants/forms.js';

const ENDPOINT = 'https://forms.example/roof';
const VISITOR = { Name: ' Ana Diaz ', 'Phone number': '(951) 555-0123', 'Property address': '1 Main St, Hemet' };

const renderForm = () => renderWithProviders(<RequestForm service="repair" fields={SERVICE_FIELDS} submitLabel="Fix my leak" />);
const send = (user) => user.click(screen.getByRole('button', { name: 'Fix my leak' }));
async function fillIn(user, values = VISITOR) {
  for (const [label, value] of Object.entries(values)) await user.type(screen.getByLabelText(label), value);
}

beforeEach(() => {
  process.env.VITE_FORM_ENDPOINT = ENDPOINT;
  AbortSignal.timeout ??= () => undefined; // jsdom doesn't have it.
  fetch.mockReset();
});
afterEach(() => delete process.env.VITE_FORM_ENDPOINT);

test('says how to fix each wrong field and goes to the first one', async () => {
  const { user, container } = renderForm();
  await user.type(screen.getByLabelText('Name'), 'Ana');
  await user.type(screen.getByLabelText('Phone number'), '555');
  await user.type(screen.getByLabelText('Email (optional)'), 'ana@');
  await send(user);

  const phone = screen.getByLabelText('Phone number');
  expect(phone).toHaveFocus();
  expect(phone).toBeInvalid();
  expect(phone).toHaveAccessibleDescription('Enter a 10-digit phone number.');
  expect(screen.getByLabelText('Email (optional)')).toHaveAccessibleDescription('Enter an email address like you@example.com.');
  expect(screen.getByLabelText('Property address')).toHaveAccessibleDescription('Enter the address of the property.');
  expect(screen.getByLabelText('Name')).toBeValid();
  expect(fetch).not.toHaveBeenCalled();
  await expectNoA11yViolations(container);

  await user.type(phone, '9515550');
  expect(phone).toBeValid();
});

test.each(['9515550123', '951.555.0123', '+1 (951) 555-0123'])('accepts the phone number %s', async (number) => {
  fetch.mockResolvedValue({ ok: true });
  const { user } = renderForm();
  await fillIn(user, { ...VISITOR, 'Phone number': number });
  await send(user);
  expect(await screen.findByText('Request sent')).toBeInTheDocument();
});

test('sends the request once and then thanks the visitor', async () => {
  let answer;
  fetch.mockReturnValue(new Promise((resolve) => { answer = resolve; }));
  const { user } = renderForm();
  await fillIn(user);
  await send(user);
  const button = screen.getByRole('button', { name: 'Sending…' });
  await user.click(button);
  await user.type(screen.getByLabelText('Name'), '{Enter}');
  expect(fetch).toHaveBeenCalledTimes(1);

  const [address, { method, body }] = fetch.mock.calls[0];
  expect([address, method]).toEqual([ENDPOINT, 'POST']);
  expect(JSON.parse(body)).toEqual({
    service: 'repair', name: 'Ana Diaz', phone: '(951) 555-0123', email: '', address: '1 Main St, Hemet',
  });

  answer({ ok: true });
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Request sent'));
  expect(button).not.toBeInTheDocument();
});

test.each([
  ['the other side refuses it', () => fetch.mockResolvedValue({ ok: false, status: 500 })],
  ['the visitor is offline', () => fetch.mockRejectedValue(new TypeError('Failed to fetch'))],
  ['the forms have no address yet', () => { process.env.VITE_FORM_ENDPOINT = ''; }],
])('asks the visitor to call and keeps the text when %s', async (_, prepare) => {
  prepare();
  const { user } = renderForm();
  await fillIn(user);
  await send(user);
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/couldn’t send your request/));
  expect(screen.getByRole('link', { name: '(951) 692-1553' })).toHaveAttribute('href', 'tel:+19516921553');
  expect(screen.queryByText('Request sent')).not.toBeInTheDocument();
  expect(screen.getByLabelText('Property address')).toHaveValue('1 Main St, Hemet');
});
