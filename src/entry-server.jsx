import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { Provider } from 'react-redux';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { createStore } from './store/index.js';

// The HTML of one page, for scripts/prerender.js. Keep the same parts around <App> as in main.jsx.
export const render = (path) => renderToString(
  <StrictMode>
    <Provider store={createStore()}>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </Provider>
  </StrictMode>,
);
