// A pill with a short fact, such as the Google rating.
export default function RatingBadge({ children }) {
  return (
    <span className="inline-flex rounded-full border border-line bg-surface px-3 py-1 text-label text-highlight">{children}</span>
  );
}
