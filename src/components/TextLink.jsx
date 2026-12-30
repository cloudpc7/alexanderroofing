import { Link } from 'react-router';
import { classNames } from '../utils/classNames.js';

// plain keeps the color of the text around it, for lists of links and phone numbers in a sentence.
const VARIANT = { highlight: 'text-highlight hover:text-action-hover', plain: 'hover:text-ink' };

// A link inside text or a list. to: a page of this site. href: a phone number, email or other site.
export default function TextLink({ variant = 'highlight', to, href, className, ...rest }) {
  const Tag = to ? Link : 'a';
  return <Tag {...(to ? { to } : { href })} {...rest} className={classNames('rounded-sm focus-ring', VARIANT[variant], className)} />;
}
