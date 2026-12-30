import { Link } from 'react-router';
import Icon from './Icon.jsx';
import { SECTION } from '../constants/navigation.js';
import { getServicePath, SERVICES } from '../constants/services.js';

// The yellow band on the services page. Each link goes to a service and opens its form.
export default function ServicePicker() {
  return (
    <nav id={SECTION.choose} tabIndex={-1} aria-label="Choose a service" className="bg-action text-on-action outline-none">
      <ul className="container-page flex flex-col gap-4 py-5 font-heading text-h3 lg:grid lg:grid-cols-3 lg:gap-6 lg:py-6">
        {SERVICES.map(({ id, name, icon }) => (
          <li key={id}>
            <Link
              to={getServicePath(id)}
              className="flex items-center gap-3 rounded-sm underline-offset-4 outline-offset-4 outline-on-action hover:underline focus-visible:outline-2 lg:justify-center lg:gap-4"
            >
              <Icon icon={icon} className="w-8" />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
