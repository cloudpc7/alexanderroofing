import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router';
import FactList from '../../../components/FactList.jsx';
import Hero from '../../../components/Hero.jsx';
import Photo from '../../../components/Photo.jsx';
import Section from '../../../components/Section.jsx';
import ServiceDropdown from '../../../components/ServiceDropdown.jsx';
import ServicePicker from '../../../components/ServicePicker.jsx';
import { CHOOSE_SERVICE_PATH } from '../../../constants/navigation.js';
import { pages } from '../../../constants/seo.js';
import { ABOUT, SERVICES, SERVICES_HERO } from '../../../constants/services.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';
import { formOpened } from '../../../store/uiSlice.js';

// Opens the form of the service that a link such as /services#repair goes to.
function useFormFromLink() {
  const dispatch = useDispatch();
  const { hash, key } = useLocation(); // key changes with every link that is followed, even to the same address.

  useEffect(() => {
    const service = SERVICES.find(({ id }) => hash === `#${id}`);
    if (service) dispatch(formOpened(service.id));
  }, [dispatch, hash, key]);
}

export default function ServicesPage() {
  usePageTitle(pages['/services'].title);
  useFormFromLink();

  return (
    <>
      <Hero {...SERVICES_HERO} link={{ to: CHOOSE_SERVICE_PATH, label: SERVICES_HERO.action }} />
      <ServicePicker />

      {SERVICES.map((service) => (
        <Section
          key={service.id}
          id={service.id}
          surface="inverse"
          divider
          tight
          title={service.title}
          titleSize="section"
          intro={service.intro}
          aside={<ServiceDropdown service={service} />}
        >
          {service.photos && (
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              {service.photos.map((photo) => (
                <Photo key={photo.name} photo={photo} sizes="(min-width: 64rem) 19rem, 50vw" className="aspect-[167/210] lg:aspect-[304/340]" />
              ))}
            </div>
          )}
        </Section>
      ))}

      <Section
        surface="surface"
        roomy
        align="center"
        title={ABOUT.title}
        titleSize="section"
        intro={ABOUT.text}
        aside={<Photo photo={{ ...ABOUT.photo, caption: null }} sizes="(min-width: 64rem) 32rem, 100vw" className="aspect-[350/240] lg:aspect-[504/360]" />}
      >
        <FactList facts={ABOUT.facts} />
      </Section>
    </>
  );
}
