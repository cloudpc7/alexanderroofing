import Heading from './Heading.jsx';

// One question and answer, always open.
export default function FaqItem({ question, answer }) {
  return (
    <div className="flex flex-col gap-2 border-b border-line py-4">
      <Heading level={3}>{question}</Heading>
      <p className="text-muted">{answer}</p>
    </div>
  );
}
