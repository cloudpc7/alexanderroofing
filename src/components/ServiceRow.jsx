import Button from './Button.jsx';
import Heading from './Heading.jsx';
import Icon from './Icon.jsx';
import { getServicePath } from '../constants/services.js';

// One service on the home page, with a link that opens its form on the services page.
export default function ServiceRow({ service: { id, name, icon, summary, action } }) {
  return (
    <li className="flex flex-col items-start gap-2 border-t-2 border-line py-6 lg:flex-row lg:items-center lg:gap-8">
      <Heading level={3} size="row" className="flex items-center gap-3 lg:w-80 lg:shrink-0 lg:gap-4 lg:font-bold">
        <Icon icon={icon} className="w-8 text-h3 text-highlight" />
        {name}
      </Heading>
      <p className="flex-1 text-body-lg text-muted">{summary}</p>
      <Button variant="text" flush to={getServicePath(id)}>{action}</Button>
    </li>
  );
}
