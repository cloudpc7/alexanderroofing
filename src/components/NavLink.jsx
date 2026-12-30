import { Link } from 'react-router';
import Icon from './Icon.jsx';
import { classNames } from '../utils/classNames.js';

const VARIANT = {
  bar: { base: 'min-h-12 gap-2 border-b-2 text-label', idle: 'border-transparent' },
  menu: { base: 'min-h-14 gap-3 font-heading text-h3', idle: 'border-b border-line' },
};
const ACTIVE = 'border-b-2 border-action text-highlight';

// A link in the top bar or the phone menu. current: "page" on its own page, or "location" while its section is on screen.
export default function NavLink({ variant = 'bar', current, icon, children, ...rest }) {
  const { base, idle } = VARIANT[variant];

  return (
    <Link
      aria-current={current}
      {...rest}
      className={classNames('flex items-center rounded-t-sm hover:text-highlight focus-ring', base, current ? ACTIVE : idle)}
    >
      <Icon icon={icon} className="size-5" />
      {children}
    </Link>
  );
}
