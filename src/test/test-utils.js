import { act, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import App from '../App.jsx';
import { createStore } from '../store/index.js';

// Renders something that needs the router and the store, such as links and forms.
export function renderWithProviders(ui, { route = '/', ...options } = {}) {
  const user = userEvent.setup();
  const store = createStore();
  const Providers = ({ children }) => (
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    </Provider>
  );
  return { user, store, ...render(ui, { wrapper: Providers, ...options }) };
}

// The whole site, opened at an address.
export const renderSite = (route) => renderWithProviders(<App />, { route });

// Pretends that the visitor scrolls the section with this id into view (true), or out of it (false).
export function scrollToSection(id, isIntersecting = true) {
  const target = document.getElementById(id);
  act(() => {
    for (const { targets, callback } of IntersectionObserver.all) if (targets.has(target)) callback([{ target, isIntersecting }]);
  });
}

// One-line accessibility check: await expectNoA11yViolations(container)
export async function expectNoA11yViolations(container) {
  expect(await axe(container)).toHaveNoViolations();
}

export * from '@testing-library/react';
