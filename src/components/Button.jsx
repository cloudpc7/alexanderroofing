import { animated } from '@react-spring/web';
import { Link } from 'react-router';
import { usePress } from '../hooks/usePress.js';
import { classNames } from '../utils/classNames.js';

const BASE = 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md py-3 text-center text-button focus-ring disabled:cursor-not-allowed disabled:opacity-40 aria-busy:cursor-progress';
// "not-disabled" instead of "enabled", because a link can't be either.
const VARIANT = {
  primary: 'bg-action text-on-action not-disabled:hover:bg-action-hover',
  secondary: 'border-[1.5px] border-line-strong text-ink not-disabled:hover:border-brand not-disabled:hover:bg-surface',
  text: 'text-action not-disabled:hover:text-action-hover',
};
const AnimatedLink = animated(Link);

const waitForNow = (event) => event.preventDefault();

// Give it "to" for a page of this site, or "href" for a phone number, email or other site: it becomes a link.
// flush: without space at the sides, so a text button lines up with the text around it.
// loading: ignores clicks but keeps the keyboard focus. Change the text along with it, such as "Sending…".
export default function Button({
  variant = 'primary', block = false, flush = false, loading = false, type = 'button', to, href, onClick, className, children, ...rest
}) {
  const press = usePress();
  const [Tag, tagProps] = to
    ? [AnimatedLink, { to }]
    : href
      ? [animated.a, { href }]
      : [animated.button, { type, 'aria-busy': loading || undefined, 'aria-disabled': loading || undefined }];

  return (
    <Tag
      {...press}
      {...tagProps}
      {...rest}
      onClick={loading ? waitForNow : onClick}
      className={classNames(BASE, VARIANT[variant], !flush && 'px-6', block && 'w-full', className)}
    >
      {children}
    </Tag>
  );
}
