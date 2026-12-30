import Button from './Button.jsx';
import Heading from './Heading.jsx';

// A card for one service with a short text and a link.
export default function ServiceCard({ title, description, to, linkLabel }) {
  return (
    <article className="flex flex-col items-start gap-3 rounded-lg border border-line bg-surface p-6">
      <span aria-hidden="true" className="h-1.5 w-12 bg-brand" />
      <Heading level={3}>{title}</Heading>
      <p className="text-muted">{description}</p>
      <Button variant="text" flush to={to}>{linkLabel} →</Button>
    </article>
  );
}
