import Brand from './Brand.jsx';
import TextLink from './TextLink.jsx';
import { HOME_PATH } from '../constants/navigation.js';

// The top of the privacy policy and the terms: only the way back.
export default function LegalHeader() {
  return (
    <header className="border-b border-line bg-page py-6">
      <div className="container-page flex items-center justify-between gap-4">
        <Brand />
        <TextLink to={HOME_PATH} className="whitespace-nowrap">Back to home</TextLink>
      </div>
    </header>
  );
}
