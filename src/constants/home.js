import { BUSINESS, SERVICE_AREA } from './business.js';
import { PHOTOS } from './photos.js';

// The words and photos of the home page, from top to bottom. The services are in services.js.
export const HERO = {
  title: ['New roof.', 'No more leaks.'],
  intro: 'Keep your home dry and looking sharp with a Hemet roofer serving the whole Inland Empire.',
  photo: PHOTOS.hero,
};

export const SERVICES_TITLE = 'Roofing that protects your home';

export const WORK = {
  title: 'Recent roofs near you',
  intro: `Real jobs from ${BUSINESS.name}’s Facebook page.`,
  photos: [PHOTOS.before, PHOTOS.during, PHOTOS.after, PHOTOS.chimney, PHOTOS.ventPipes, PHOTOS.turbineVent],
};

export const STEPS = {
  title: 'From leak to dry in four steps',
  items: ['You call.', 'We look at your roof.', 'You get a clear written price.', 'We put on a roof you can count on.'],
};

export const REVIEWS = {
  title: 'Homeowners who stayed dry',
  action: 'Read more on Google',
  items: [
    {
      name: 'David Sanchez',
      text: 'A leak after a fall downpour, traced, quoted on the spot and repaired, with photos of what he found.',
    },
    {
      name: 'Martin Corona',
      text: 'A repeat customer who first hired Alexander for tile replacement. Martin says he “is very professional!”',
    },
    {
      name: 'Kalani Schaffner',
      text: 'The leak was found right away and fixed the same visit, at a price the customer was happy with.',
    },
  ],
};

export const AREAS = { title: 'Where we work', intro: SERVICE_AREA };

export const FAQ = {
  title: 'Frequently asked questions',
  intro: `Still have a question? Call ${BUSINESS.phone.label}.`,
  items: [
    {
      question: 'Are you licensed?',
      answer: `Yes. ${BUSINESS.name} holds California ${BUSINESS.license.type} roofing license ${BUSINESS.license.number}.`,
    },
    { question: 'How do I get a quote?', answer: `Call ${BUSINESS.phone.label} or send the form to ask for a quote.` },
    {
      question: 'Can you fix my tile roof?',
      answer: 'Tell us your roof type and what you’re seeing, and we’ll tell you if we can help.',
    },
    {
      question: 'Repair or replace?',
      answer: 'It depends on the roof’s age and the damage. An inspection shows which makes sense.',
    },
    {
      question: 'How long does a new roof take?',
      answer: 'It depends on roof size, material and weather. Ask for a date with your price.',
    },
    { question: 'What areas do you serve?', answer: `${SERVICE_AREA}. Call to check your address.` },
  ],
};

export const CONTACT = {
  title: 'Get your roof price',
  intro: 'A clear number and a plan for your home, with no pressure to commit.',
  submitLabel: 'Send my request',
};
