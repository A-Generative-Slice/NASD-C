import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import { PageRouter } from './components/pages/PageRouter';

const rootEl = document.getElementById('root')!;
const tree = (
  <StrictMode>
    <PageRouter pathname={window.location.pathname} />
  </StrictMode>
);

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, tree);
} else {
  createRoot(rootEl).render(tree);
}
