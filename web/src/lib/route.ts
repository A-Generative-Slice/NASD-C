export function normalizeRoutePath(rawPathname: string): string {
  const clean = (rawPathname || '/').split('?')[0].split('#')[0];
  if (!clean || clean === '/' || clean === '/index.html') return '/';
  const withoutIndex = clean.replace(/\/index\.html$/, '');
  const withLeading = withoutIndex.startsWith('/') ? withoutIndex : `/${withoutIndex}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}
