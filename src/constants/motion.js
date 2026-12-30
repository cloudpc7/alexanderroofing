// How things move. Every react-spring animation uses one of these, so the whole site feels the same.
export const SPRING = {
  // Buttons: quick, with a little bounce.
  press: { tension: 600, friction: 18 },
  // The menu, the forms and messages that open. clamp: stops at the end instead of going past it.
  open: { tension: 320, friction: 32, clamp: true },
  // Sections that come into view.
  reveal: { tension: 170, friction: 26 },
};
