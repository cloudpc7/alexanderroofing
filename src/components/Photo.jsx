import Picture from './Picture.jsx';
import { classNames } from '../utils/classNames.js';

// A photo of a job, with rounded corners and its caption. photo: one from constants/photos.js.
// className sets its shape, such as aspect-square. The photo fills that, and what doesn't fit is cut off.
export default function Photo({ photo: { name, alt, caption }, sizes, className }) {
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <Picture name={name} alt={alt} sizes={sizes} className={classNames('w-full rounded-md object-cover', className)} />
      {caption && <figcaption className="text-small text-muted">{caption}</figcaption>}
    </figure>
  );
}
