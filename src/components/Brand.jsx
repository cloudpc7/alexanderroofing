import { Link } from 'react-router';
import { BUSINESS } from '../constants/business.js';
import { HOME_PATH } from '../constants/navigation.js';
import { classNames } from '../utils/classNames.js';

// The name of the business at the top of a page, which leads to the home page.
export default function Brand({ className = 'font-heading text-h3' }) {
  return <Link to={HOME_PATH} className={classNames('rounded-sm focus-ring', className)}>{BUSINESS.name}</Link>;
}
