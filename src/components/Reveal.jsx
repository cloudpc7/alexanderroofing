import { animated, useSpring } from '@react-spring/web';
import { useEffect, useRef } from 'react';
import { SPRING } from '../constants/motion.js';
import { classNames } from '../utils/classNames.js';

const SHOWN = { opacity: 1, y: 0 };
const WAITING = { opacity: 0, y: 24 };
// A little inside the window, so the visitor sees it move.
const IN_VIEW = { rootMargin: '0px 0px -10% 0px' };

// Fades its content in when the visitor scrolls to it. The page's HTML always has it visible. It only waits once the
// site runs, and only below the window, so nothing disappears before someone's eyes or for search engines.
export default function Reveal({ className, ...rest }) {
  const ref = useRef(null);
  const [style, api] = useSpring(() => ({ ...SHOWN, config: SPRING.reveal }));

  useEffect(() => {
    const element = ref.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || element.getBoundingClientRect().top < window.innerHeight) return undefined;

    api.set(WAITING);
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      observer.disconnect();
      api.start(SHOWN);
    }, IN_VIEW);
    observer.observe(element);

    return () => {
      observer.disconnect();
      api.set(SHOWN);
    };
  }, [api]);

  return <animated.div ref={ref} {...rest} style={style} className={classNames('print:transform-none! print:opacity-100!', className)} />;
}
