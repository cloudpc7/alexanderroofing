import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import Icon from './Icon.jsx';
import TextLink from './TextLink.jsx';
import { BUSINESS, LICENSE_HOLDER, LICENSE_NUMBER, PLACE, SERVICE_AREA } from '../constants/business.js';
import { EXPLORE_LINKS, LEGAL_LINKS } from '../constants/navigation.js';
import { useCurrentYear } from '../hooks/useCurrentYear.js';

const CONTACT_LINES = [
  { icon: faLocationDot, label: PLACE },
  { icon: faPhone, ...BUSINESS.phone },
  { icon: faEnvelope, ...BUSINESS.email },
];

// One column with a title and a list.
function Column({ title, children }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <h2 className="font-body text-label text-ink">{title}</h2>
      <ul className="flex flex-col items-start gap-2">{children}</ul>
    </div>
  );
}

const renderLinks = (links, variant) => links.map(({ to, label }) => (
  <li key={to}><TextLink variant={variant} to={to}>{label}</TextLink></li>
));

// The bottom of every page: one column on phones, two on tablets and four on desktops.
export default function Footer() {
  const year = useCurrentYear();

  return (
    <footer className="border-t border-line bg-page pt-12 pb-8 text-muted">
      <div className="container-page flex flex-col gap-8">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4 xl:gap-12">
          <div className="flex flex-col gap-2">
            <p className="font-heading text-h3 text-ink">{BUSINESS.name}</p>
            <p>Roofing for {SERVICE_AREA}.</p>
            <p>{LICENSE_HOLDER}, {LICENSE_NUMBER}</p>
          </div>
          <Column title="Contact">
            {CONTACT_LINES.map(({ icon, label, href }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon icon={icon} className="text-highlight" />
                {href ? <TextLink variant="plain" href={href}>{label}</TextLink> : label}
              </li>
            ))}
          </Column>
          <Column title="Explore">{renderLinks(EXPLORE_LINKS, 'plain')}</Column>
          <Column title="Legal">{renderLinks(LEGAL_LINKS)}</Column>
        </div>
        <p className="text-small">© {year} {BUSINESS.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
