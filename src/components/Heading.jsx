import { classNames } from '../utils/classNames.js';

// How each kind of heading looks on phones, and on desktops where the design makes it larger.
const SIZE = {
  hero: 'text-h1 xl:text-display',
  large: 'text-h1',
  section: 'text-h2 lg:text-h1',
  medium: 'text-h2',
  row: 'text-h3 lg:text-h2',
  small: 'text-h3',
};
const SIZE_OF_LEVEL = { 1: 'large', 2: 'large', 3: 'small' };

// level is the place in the page's outline: one 1 per page, and no steps skipped. size only changes how it looks.
export default function Heading({ level = 2, size = SIZE_OF_LEVEL[level], className, ...rest }) {
  const Tag = `h${level}`;
  return <Tag {...rest} className={classNames(SIZE[size], className)} />;
}
