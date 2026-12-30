import Heading from '../../../components/Heading.jsx';
import { EFFECTIVE_DATE } from '../../../constants/legal.js';
import { pages } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';

const DATE_NOTE = EFFECTIVE_DATE
  ? `Effective ${EFFECTIVE_DATE}.`
  : 'Draft for owner and legal review. The effective date is added when the site goes live.';

// The privacy policy or the terms. path: its address, for the title of the tab. The texts are in constants/legal.js.
export default function LegalPage({ path, title, intro, sections }) {
  usePageTitle(pages[path].title);

  return (
    <div className="container-page pt-12 pb-16">
      <div className="flex max-w-200 flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Heading level={1}>{title}</Heading>
          <p className="text-small text-highlight">{DATE_NOTE}</p>
          <p className="text-body-lg text-muted">{intro}</p>
        </div>
        {sections.map((section) => (
          <section key={section.title} className="flex flex-col gap-2">
            <Heading size="small">{section.title}</Heading>
            <p className="text-muted">{section.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
