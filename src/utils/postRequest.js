const TIMEOUT = 15_000;

// Sends a form to VITE_FORM_ENDPOINT: see .env.example. It fails when that is empty, or when the other side doesn't
// accept the request, so the form never says that something was sent when it wasn't.
export async function postRequest(request) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (!endpoint) throw new Error('VITE_FORM_ENDPOINT is empty, so the forms have nowhere to go. See .env.example.');

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!response.ok) throw new Error(`The form was refused with status ${response.status}.`);
}
