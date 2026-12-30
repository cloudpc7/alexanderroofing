const EMAIL = /^\S+@\S+\.\S+$/;

// A US number has 10 digits. A 1 before it is the country code.
const isPhone = (value) => value.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '').length === 10;

// The fields of the forms. isValid gets the text without spaces around it, and error says how to fix it.
export const FIELDS = {
  name: {
    label: 'Name',
    placeholder: 'Your name',
    autoComplete: 'name',
    isValid: Boolean,
    error: 'Enter your name.',
  },
  phone: {
    label: 'Phone number',
    placeholder: '(951) 555-0123',
    type: 'tel',
    autoComplete: 'tel',
    isValid: isPhone,
    error: 'Enter a 10-digit phone number.',
  },
  email: {
    label: 'Email (optional)',
    placeholder: 'you@example.com',
    type: 'email',
    autoComplete: 'email',
    optional: true,
    isValid: (value) => !value || EMAIL.test(value),
    error: 'Enter an email address like you@example.com.',
  },
  address: {
    label: 'Property address',
    placeholder: 'Street and city',
    autoComplete: 'street-address',
    isValid: Boolean,
    error: 'Enter the address of the property.',
  },
};

export const QUOTE_FIELDS = ['name', 'phone', 'address'];
export const SERVICE_FIELDS = ['name', 'phone', 'email', 'address'];

// What the home page's form is called in a request. The others use the id of their service: see services.js.
export const QUOTE_SERVICE = 'quote';
