import { BUSINESS, PLACE } from './business.js';

// The date the site goes live, such as 'January 15, 2027', once the owner and a lawyer have checked both texts.
// Until then the pages say that they are a draft, and search engines are asked not to list them.
export const EFFECTIVE_DATE = null;

const CONTACT_US = {
  title: 'Contact us',
  text: `${BUSINESS.name}, ${PLACE}. Phone ${BUSINESS.phone.label}. Email ${BUSINESS.email.label}.`,
};

export const PRIVACY = {
  title: 'Privacy Policy',
  intro: `This policy explains what ${BUSINESS.name} collects through this website and how it is used.`,
  sections: [
    {
      title: 'Information we collect',
      text: 'When you send the quote form, we receive your name, phone number and property address. If you call or email us, we receive what you choose to share. The company that hosts this website may record technical details such as your IP address and browser type.',
    },
    {
      title: 'How we use it',
      text: 'We use your information to respond to your request, prepare a quote, schedule work and keep business records.',
    },
    {
      title: 'Who we share it with',
      text: 'We do not sell or rent your personal information. We share it only with service providers that help us run the business and website, or when the law requires it.',
    },
    {
      title: 'Cookies and tracking',
      text: 'This website does not use advertising cookies. It does not change how it behaves in response to a browser Do Not Track signal.',
    },
    {
      title: 'How long we keep it and how we protect it',
      text: 'We keep information only as long as needed for the purposes above or as required by law. We take reasonable steps to protect it, but no method of sending or storing data is completely secure.',
    },
    {
      title: 'Your choices',
      text: 'You can ask to see, correct or delete the information you gave us. California residents may have additional rights under state law.',
    },
    {
      title: 'Children',
      text: 'This website is meant for adults. We do not knowingly collect information from children under 13.',
    },
    {
      title: 'Changes to this policy',
      text: 'If this policy changes, the new version will be posted on this page with a new effective date.',
    },
    CONTACT_US,
  ],
};

export const TERMS = {
  title: 'Terms and Conditions',
  intro: `These terms apply when you use the ${BUSINESS.name} website.`,
  sections: [
    {
      title: 'Using this website',
      text: 'You may use this website to learn about our services and to contact us. Do not misuse it, interfere with it or send false information.',
    },
    {
      title: 'Quotes',
      text: `Sending the form or calling does not create a contract. Prices, scope and schedule are set only in a written agreement signed by you and ${BUSINESS.name}.`,
    },
    {
      title: 'Website information',
      text: 'Information here is general and may change. It is not a promise about your roof or your project.',
    },
    {
      title: 'Photos and content',
      text: `Photos, text and the ${BUSINESS.name} name and logo belong to ${BUSINESS.name} or their owners. Do not copy or reuse them without permission.`,
    },
    {
      title: 'Links to other sites',
      text: 'This website may link to sites such as Google or Facebook. We are not responsible for their content or practices.',
    },
    {
      title: 'Liability',
      text: `To the extent the law allows, ${BUSINESS.name} is not liable for losses from using this website. This does not limit rights you have under a signed work agreement or under California law.`,
    },
    { title: 'Governing law', text: 'California law governs these terms.' },
    {
      title: 'Changes to these terms',
      text: 'If these terms change, the new version will be posted on this page with a new effective date.',
    },
    CONTACT_US,
  ],
};
