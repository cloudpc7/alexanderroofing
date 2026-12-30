import Button from './Button.jsx';
import Heading from './Heading.jsx';
import Picture from './Picture.jsx';

// Phones say two thirds of the real width. Their screens are so sharp that nobody sees it, and the photo comes much sooner.
const PHOTO_SIZES = '(min-width: 64rem) max(50vw, 60rem), (min-width: 40rem) 100vw, max(67vw, 18rem)';

// The top of a page: the text beside a photo on desktops, and below it on phones. A hammer lies faintly behind the text.
// title: a list with the lines of the heading. link: where the button goes, as { to, label }.
export default function Hero({ title, intro, link, photo }) {
  return (
    <section aria-label="Introduction" className="grid bg-inverse text-on-inverse lg:min-h-160 lg:grid-cols-2">
      <div className="relative isolate flex flex-col justify-center overflow-clip">
        <Picture
          name="hammer"
          alt=""
          sizes="(min-width: 64rem) 38rem, 22rem"
          className="absolute top-44.5 left-1/2 -z-10 h-36.5 w-85 max-w-none -translate-1/2 -rotate-20 object-cover opacity-40 mix-blend-screen lg:top-[48%] lg:h-64.25 lg:w-150"
        />
        <div className="flex w-full flex-col items-start gap-6 px-(--page-gutter) py-12 lg:ml-auto lg:max-w-180 lg:pr-8">
          <Heading level={1} size="hero">
            {/* The space keeps the lines apart for screen readers and search engines. */}
            {title.map((line) => <span key={line} className="block">{line}{' '}</span>)}
          </Heading>
          <p className="max-w-134 text-body-lg text-on-inverse-muted">{intro}</p>
          <Button to={link.to}>{link.label}</Button>
        </div>
      </div>
      <div className="relative order-first h-70 md:h-100 lg:order-none lg:h-auto">
        <Picture
          name={photo.name}
          alt={photo.alt}
          priority
          sizes={PHOTO_SIZES}
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </section>
  );
}
