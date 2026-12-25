import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { PageRouter } from './components/pages/PageRouter';
import { ALL_STATIC_ROUTES, getSubPageHeadMeta } from './data/pages';

export { ALL_STATIC_ROUTES, getSubPageHeadMeta };

export function render(pathname = '/'): string {
  return renderToString(
    <StrictMode>
      <PageRouter pathname={pathname} />
    </StrictMode>
  );
}
