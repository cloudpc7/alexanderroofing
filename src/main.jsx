import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { createStore } from './store/index.js';
import './theme/fonts.css';
import './theme/global.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <Provider store={createStore()}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);

// "npm run build" already put the text of each page in its HTML, and React takes that over.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
