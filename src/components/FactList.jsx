// Short facts beside each other, each with a yellow line. facts: a list of { title, text }.
export default function FactList({ facts }) {
  return (
    <dl className="grid gap-4 lg:grid-cols-3 lg:items-start lg:gap-6">
      {facts.map(({ title, text }) => (
        <div key={title} className="flex flex-col gap-1 border-l-2 border-action pl-3">
          <dt className="text-body-lg">{title}</dt>
          <dd className="text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
