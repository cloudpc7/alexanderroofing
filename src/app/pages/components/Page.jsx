import Button from '../../../components/Button.jsx';
import FaqItem from '../../../components/FaqItem.jsx';
import Heading from '../../../components/Heading.jsx';
import Input from '../../../components/Input.jsx';
import RatingBadge from '../../../components/RatingBadge.jsx';
import ServiceCard from '../../../components/ServiceCard.jsx';
import ServiceDropdown from '../../../components/ServiceDropdown.jsx';
import { FIELDS } from '../../../constants/forms.js';
import { FAQ } from '../../../constants/home.js';
import { QUOTE_LINK } from '../../../constants/navigation.js';
import { getServicePath, SERVICES } from '../../../constants/services.js';

const { label, placeholder, error } = FIELDS.phone;

// One group of parts with its name.
function Group({ title, className, children }) {
  return (
    <section className="flex flex-col gap-4">
      <Heading size="medium">{title}</Heading>
      <div className={className}>{children}</div>
    </section>
  );
}

// Every shared part in all of its looks, at /components while "npm run dev" runs. It isn't in the finished site.
export default function ComponentsPage() {
  return (
    <div className="container-page flex flex-col gap-12 py-12">
      <Heading level={1}>Components</Heading>
      <Group title="Buttons" className="flex flex-col items-start gap-4">
        {['primary', 'secondary', 'text'].map((variant) => (
          <div key={variant} className="flex flex-wrap gap-4">
            <Button variant={variant}>{QUOTE_LINK.label}</Button>
            <Button variant={variant} disabled>{QUOTE_LINK.label}</Button>
            <Button variant={variant} loading>Sending…</Button>
          </div>
        ))}
      </Group>
      <Group title="Text fields" className="grid items-start gap-4 md:grid-cols-3">
        <Input label={label} placeholder={placeholder} />
        <Input label={label} defaultValue="555" error={error} />
        <Input label={label} placeholder={placeholder} disabled />
      </Group>
      <Group title="Service forms" className="grid items-start gap-4 lg:grid-cols-3">
        {SERVICES.map((service) => <ServiceDropdown key={service.id} service={service} />)}
      </Group>
      <Group title="Cards and badges" className="grid items-start gap-6 md:grid-cols-2">
        {SERVICES.map(({ id, name, summary, action }) => (
          <ServiceCard key={id} title={name} description={summary} to={getServicePath(id)} linkLabel={action} />
        ))}
        <FaqItem {...FAQ.items[0]} />
        <div><RatingBadge>★ 4.9 on Google</RatingBadge></div>
      </Group>
    </div>
  );
}
