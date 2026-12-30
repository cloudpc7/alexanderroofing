import Stars from './Stars.jsx';

// What one customer said on Google, in our words.
export default function ReviewCard({ name, text }) {
  return (
    <li className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-6">
      <p className="text-body-lg">{text}</p>
      <p className="text-small text-muted">
        <Stars className="mr-1.5 text-xs" />
        <span className="sr-only">5 out of 5 stars, </span>
        {name} · Google review summary
      </p>
    </li>
  );
}
