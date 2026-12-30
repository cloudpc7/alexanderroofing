import { TextDecoder, TextEncoder } from 'node:util';
import '@testing-library/jest-dom';
import { Globals } from '@react-spring/web';
import { toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

// Springs jump to their end, so tests don't wait for them.
Globals.assign({ skipAnimation: true });

// jsdom does not provide these. React Router needs the first two.
Object.assign(globalThis, { TextDecoder, TextEncoder });
// No test may reach the network. One that needs a response replaces this with its own.
globalThis.fetch = jest.fn(() => Promise.reject(new Error('Tests must not use the network.')));
// Reports "reduce motion", so animations finish at once.
globalThis.matchMedia = (query) => ({
  matches: query.includes('prefers-reduced-motion'),
  addEventListener: () => {},
  removeEventListener: () => {},
});
// Nothing comes into view by itself. scrollToSection() in test-utils.js does that.
globalThis.IntersectionObserver = class {
  static all = new Set();

  constructor(callback) {
    this.callback = callback;
    this.targets = new Set();
    IntersectionObserver.all.add(this);
  }

  observe(target) {
    this.targets.add(target);
  }

  disconnect() {
    IntersectionObserver.all.delete(this);
  }
};

if (globalThis.HTMLElement) {
  HTMLElement.prototype.scrollIntoView = jest.fn();
  window.scrollTo = jest.fn();
}
