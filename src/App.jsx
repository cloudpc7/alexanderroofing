import { useReducedMotion } from '@react-spring/web';
import { lazy, Suspense } from 'react';
import { Outlet, Route, Routes } from 'react-router';
import HomePage from './app/pages/home/Page.jsx';
import LegalPage from './app/pages/legal/Page.jsx';
import NotFoundPage from './app/pages/not-found/Page.jsx';
import ServicesPage from './app/pages/services/Page.jsx';
import CallBar from './components/CallBar.jsx';
import Footer from './components/Footer.jsx';
import LegalHeader from './components/LegalHeader.jsx';
import NavBar from './components/NavBar.jsx';
import { PRIVACY, TERMS } from './constants/legal.js';
import { CALL_BAR_LINKS, HOME_PATH, PRIVACY_PATH, SERVICES_PATH, TERMS_PATH } from './constants/navigation.js';
import { useNavigationScroll } from './hooks/useNavigationScroll.js';
import { usePagePath } from './hooks/usePagePath.js';

// The shared components in every look. Only while developing: it isn't part of the finished site.
const ComponentsPage = import.meta.env.DEV ? lazy(() => import('./app/pages/components/Page.jsx')) : null;

const MAIN_ID = 'main-content';

// What every page has around it. The footer stays at the bottom of the window on short pages.
// tabIndex lets the "Skip to main content" link and useNavigationScroll move focus to the page.
function Layout({ header }) {
  useNavigationScroll(MAIN_ID);
  const callBarLink = CALL_BAR_LINKS[usePagePath()];

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href={`#${MAIN_ID}`}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:rounded-md focus:bg-action focus:px-5 focus:py-3 focus:text-button focus:text-on-action"
      >
        Skip to main content
      </a>
      {header}
      <main id={MAIN_ID} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      {callBarLink && <CallBar quoteLink={callBarLink} />}
    </div>
  );
}

// A new page goes in src/app/pages, gets a <Route> here, and an entry in constants/seo.js.
// This needs a router and the store around it: main.jsx has the ones for browsers, and entry-server.jsx those for the build.
export default function App() {
  // Turns off every react-spring animation for people who turned off motion on their device.
  useReducedMotion();

  return (
    <Routes>
      <Route element={<Layout header={<NavBar />} />}>
        <Route path={HOME_PATH} element={<HomePage />} />
        <Route path={SERVICES_PATH} element={<ServicesPage />} />
        <Route path="*" element={<NotFoundPage />} />
        {ComponentsPage && <Route path="/components" element={<Suspense><ComponentsPage /></Suspense>} />}
      </Route>
      <Route element={<Layout header={<LegalHeader />} />}>
        <Route path={PRIVACY_PATH} element={<LegalPage key={PRIVACY_PATH} path={PRIVACY_PATH} {...PRIVACY} />} />
        <Route path={TERMS_PATH} element={<LegalPage key={TERMS_PATH} path={TERMS_PATH} {...TERMS} />} />
      </Route>
    </Routes>
  );
}
