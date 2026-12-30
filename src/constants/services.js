import { faClipboardCheck, faHouse, faWrench } from '@fortawesome/free-solid-svg-icons';
import { BUSINESS, LICENSE_NUMBER } from './business.js';
import { SERVICES_PATH } from './navigation.js';
import { PHOTOS } from './photos.js';

// What Alexander Roofing does, in the order of the services page. The home page shows them the other way around.
// id: the section on the services page, such as /services#repair. That link also opens the form in it.
// summary and action are for the home page. The rest is for the services page.
export const SERVICES = [
  {
    id: 'inspection',
    name: 'Inspection',
    icon: faClipboardCheck,
    summary: 'Know your roof’s condition before the rain does.',
    action: 'Book an inspection',
    title: 'Book a roof inspection',
    intro: 'Know your roof’s condition before the rain does. Book a look before the wet season, a home sale or an insurance renewal.',
    formLabel: 'Book an inspection',
    submitLabel: 'Book my inspection',
  },
  {
    id: 'replacement',
    name: 'Replacement',
    icon: faHouse,
    summary: 'A clean new roof that protects your home for years.',
    action: 'Price a new roof',
    title: 'Price a new roof',
    intro: 'A clean new roof that protects your home for years. If yours is worn out or the leaks keep coming back, it may be time.',
    photos: [PHOTOS.before, PHOTOS.after],
    formLabel: 'Request a price',
    submitLabel: 'Price my new roof',
  },
  {
    id: 'repair',
    name: 'Repair',
    icon: faWrench,
    summary: 'Stop the leak before it reaches your ceiling.',
    action: 'Fix my leak',
    title: 'Stop the leak',
    intro: 'A ceiling stain, a missing shingle or a drip after rain means it’s time to call. Stop the leak before it reaches your ceiling.',
    formLabel: 'Report a leak',
    submitLabel: 'Fix my leak',
  },
];

export const getServicePath = (id) => `${SERVICES_PATH}#${id}`;

export const SERVICES_HERO = {
  title: ['Straight answers.', 'Solid roofs.'],
  intro: 'From the first inspection to the final shingle, Alexander’s on it.',
  action: 'Get a Straight-Up Estimate',
  photo: PHOTOS.chimney,
};

export const ABOUT = {
  title: 'A local roofer you can check',
  text: `${BUSINESS.name} is a Hemet roofing contractor, owned by ${BUSINESS.owner} and serving homes across the Inland Empire. Inspections, new roofs and leak repairs all start with a call to the same local business.`,
  photo: PHOTOS.ventPipes,
  facts: [
    { title: `${BUSINESS.license.type} licensed`, text: `${LICENSE_NUMBER}, since ${BUSINESS.license.since}` },
    { title: `${BUSINESS.rating.score} on Google`, text: `From ${BUSINESS.rating.count} reviews` },
    { title: 'Bonded', text: 'Workers’ comp on file' },
  ],
};
