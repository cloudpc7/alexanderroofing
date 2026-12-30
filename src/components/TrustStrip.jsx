import Stars from './Stars.jsx';
import { BUSINESS, LICENSE_HOLDER, LICENSE_NUMBER } from '../constants/business.js';

// The yellow band with the Google rating and the license.
export default function TrustStrip() {
  return (
    <section aria-label="Rating and license" className="bg-action py-6 text-on-action">
      <div className="mx-auto flex max-w-360 flex-col items-center gap-2 px-(--page-gutter) text-center text-body-lg lg:flex-row lg:justify-center lg:gap-6 lg:font-heading xl:px-16 xl:text-h3">
        <Stars className="h-8 items-center text-h3" />
        <p>{BUSINESS.rating.score} from {BUSINESS.rating.count} Google reviews</p>
        <p>
          {LICENSE_HOLDER}<span className="max-lg:sr-only">, </span>
          <span className="max-lg:block">{LICENSE_NUMBER}</span>
        </p>
      </div>
    </section>
  );
}
