import { useId } from 'react';
import Heading from './Heading.jsx';
import Reveal from './Reveal.jsx';
import { classNames } from '../utils/classNames.js';

const SURFACE = { page: 'bg-page', surface: 'bg-surface', inverse: 'bg-inverse text-on-inverse' };
const INTRO = { large: 'text-body-lg', normal: 'text-body' };
const ALIGN = { start: 'lg:items-start', center: 'lg:items-center' };

// One band of a page, as wide as the window, with its content in the middle.
// id: for links such as /#reviews. They also move the keyboard focus here, which tabIndex allows.
// aside: what stands beside the text on desktops and below it on phones, such as a form. align: where, next to that text.
// tight: less space between the title, the intro and the rest.
// roomy: more space above and below on desktops, and a little less between the texts on phones.
export default function Section({
  id, surface = 'page', divider = false, tight = false, roomy = false,
  title, titleSize, intro, introSize = 'large', aside, align = 'start', className, children, ...rest
}) {
  const titleId = useId();

  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      aria-labelledby={title ? titleId : undefined}
      {...rest}
      className={classNames('py-12 outline-none', roomy ? 'lg:py-20' : 'lg:py-16', SURFACE[surface], divider && 'border-t border-line', className)}
    >
      <Reveal className={classNames('container-page', aside && ['grid gap-8 lg:grid-cols-[632fr_504fr] lg:gap-16', ALIGN[align]].join(' '))}>
        <div className={classNames('flex min-w-0 flex-col', tight ? 'gap-4' : roomy ? 'gap-5 lg:gap-6' : 'gap-6')}>
          {title && <Heading size={titleSize} id={titleId}>{title}</Heading>}
          {intro && <p className={classNames(INTRO[introSize], 'text-muted')}>{intro}</p>}
          {children}
        </div>
        {aside}
      </Reveal>
    </section>
  );
}
