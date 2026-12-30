import Button from '../../../components/Button.jsx';
import Heading from '../../../components/Heading.jsx';
import { HOME_PATH, QUOTE_LINK } from '../../../constants/navigation.js';
import { NOT_FOUND_TITLE } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';

// Shown for every address that has no page.
export default function NotFoundPage() {
  usePageTitle(NOT_FOUND_TITLE);

  return (
    <div className="container-page flex flex-col items-start gap-6 py-16 lg:py-30">
      <Heading level={1} size="hero">Page not found</Heading>
      <p className="text-body-lg text-muted">That page doesn’t exist or has moved. You can still ask for a quote from here.</p>
      <div className="flex flex-wrap gap-4">
        <Button to={QUOTE_LINK.to}>{QUOTE_LINK.label}</Button>
        <Button variant="secondary" to={HOME_PATH}>Back to home</Button>
      </div>
    </div>
  );
}
