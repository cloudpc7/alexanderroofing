import Button from '../../../components/Button.jsx';
import FaqItem from '../../../components/FaqItem.jsx';
import Hero from '../../../components/Hero.jsx';
import Photo from '../../../components/Photo.jsx';
import RequestForm from '../../../components/RequestForm.jsx';
import ReviewCard from '../../../components/ReviewCard.jsx';
import Section from '../../../components/Section.jsx';
import ServiceRow from '../../../components/ServiceRow.jsx';
import TrustStrip from '../../../components/TrustStrip.jsx';
import { BUSINESS } from '../../../constants/business.js';
import { QUOTE_FIELDS, QUOTE_SERVICE } from '../../../constants/forms.js';
import { AREAS, CONTACT, FAQ, HERO, REVIEWS, SERVICES_TITLE, STEPS, WORK } from '../../../constants/home.js';
import { NAV_LINKS, QUOTE_LINK, SECTION } from '../../../constants/navigation.js';
import { pages } from '../../../constants/seo.js';
import { SERVICES } from '../../../constants/services.js';
import { useActiveSection } from '../../../hooks/useActiveSection.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';

const NAV_SECTIONS = NAV_LINKS.map(({ section }) => section);

// The questions in two columns. On phones the second one follows the first.
const FAQ_MIDDLE = Math.ceil(FAQ.items.length / 2);
const FAQ_COLUMNS = [FAQ.items.slice(0, FAQ_MIDDLE), FAQ.items.slice(FAQ_MIDDLE)];

export default function HomePage() {
  usePageTitle(pages['/'].title);
  useActiveSection(NAV_SECTIONS);

  return (
    <>
      <Hero {...HERO} link={QUOTE_LINK} />
      <TrustStrip />

      <Section id={SECTION.services} surface="surface" title={SERVICES_TITLE} titleSize="section">
        <ul>
          {SERVICES.toReversed().map((service) => <ServiceRow key={service.id} service={service} />)}
        </ul>
      </Section>

      <Section id={SECTION.work} title={WORK.title} intro={WORK.intro} introSize="normal">
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-8">
          {WORK.photos.map((photo) => (
            <Photo key={photo.name} photo={photo} sizes="(min-width: 64rem) 24rem, 50vw" className="aspect-[169/220] lg:aspect-[384/460]" />
          ))}
        </div>
      </Section>

      <Section surface="surface" title={STEPS.title}>
        <ol className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {STEPS.items.map((step, index) => (
            <li key={step} className="flex flex-col gap-2 border-t border-line pt-4">
              <span aria-hidden="true" className="font-heading text-h1 text-highlight">{index + 1}</span>
              <span className="text-body-lg">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id={SECTION.reviews} title={REVIEWS.title}>
        <ul className="grid gap-3 lg:grid-cols-3 lg:items-start lg:gap-6">
          {REVIEWS.items.map((review) => <ReviewCard key={review.name} {...review} />)}
        </ul>
        <Button variant="text" flush href={BUSINESS.googleReviews} target="_blank" rel="noopener" className="self-start">
          {REVIEWS.action}<span className="sr-only">, in a new tab</span>
        </Button>
      </Section>

      <Section surface="surface" tight title={AREAS.title} intro={AREAS.intro} />

      <Section id={SECTION.faq} tight title={FAQ.title} titleSize="medium" intro={FAQ.intro} introSize="normal">
        <div className="grid lg:grid-cols-2 lg:gap-16">
          {FAQ_COLUMNS.map((items) => (
            <div key={items[0].question}>
              {items.map((item) => <FaqItem key={item.question} {...item} />)}
            </div>
          ))}
        </div>
      </Section>

      <Section
        id={SECTION.contact}
        surface="inverse"
        divider
        tight
        align="center"
        title={CONTACT.title}
        titleSize="section"
        intro={CONTACT.intro}
        aside={(
          <div className="rounded-lg bg-surface p-6 lg:p-8">
            <RequestForm service={QUOTE_SERVICE} fields={QUOTE_FIELDS} submitLabel={CONTACT.submitLabel} />
          </div>
        )}
      />
    </>
  );
}
