import { faStar } from '@fortawesome/free-solid-svg-icons';
import Icon from './Icon.jsx';
import { classNames } from '../utils/classNames.js';

const STARS = [1, 2, 3, 4, 5];

// Five stars in the color and size of the text around them. They are decoration, so also say the rating in words.
export default function Stars({ className }) {
  return (
    <span aria-hidden="true" className={classNames('inline-flex', className)}>
      {STARS.map((star) => <Icon key={star} icon={faStar} className="w-[1.125em]" />)}
    </span>
  );
}
