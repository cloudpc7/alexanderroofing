import Button from './Button.jsx';
import { BUSINESS } from '../constants/business.js';
import { QUOTE_LINK } from '../constants/navigation.js';

// The bar with "Call" and "Get a quote" that stays at the bottom of phones. quoteLink: where the second one goes.
// Put it after the footer. The first element is the empty space that keeps the bar from covering it.
export default function CallBar({ quoteLink = QUOTE_LINK.to }) {
  return (
    <>
      <div aria-hidden="true" className="h-[calc(--spacing(18)+1px+env(safe-area-inset-bottom))] lg:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-10 flex gap-3 border-t border-line bg-page px-(--page-gutter) pt-3 pb-[calc(--spacing(3)+env(safe-area-inset-bottom))] lg:hidden">
        <Button variant="text" flush href={BUSINESS.phone.href} className="flex-1">Call</Button>
        <Button flush to={quoteLink} className="flex-1">{QUOTE_LINK.label}</Button>
      </div>
    </>
  );
}
