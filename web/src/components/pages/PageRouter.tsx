import { App } from '../../App';
import { getGuideByPath, getLocationByPath, getServiceByPath } from '../../data/pages';
import { normalizeRoutePath } from '../../lib/route';
import { CostEstimatorPage } from './CostEstimatorPage';
import { GuideDetailPage, GuidesHubPage } from './GuidesPages';
import { LocationDetailPage, LocationsHubPage } from './LocationsPages';
import { ServiceDetailPage, ServicesHubPage } from './ServicesPages';

interface PageRouterProps {
  pathname: string;
}

export function PageRouter({ pathname }: PageRouterProps) {
  const path = normalizeRoutePath(pathname);

  if (path === '/') return <App />;
  if (path === '/pricing/') return <CostEstimatorPage />;
  if (path === '/services/') return <ServicesHubPage />;
  if (path === '/locations/') return <LocationsHubPage />;
  if (path === '/guides/') return <GuidesHubPage />;

  const svc = getServiceByPath(path);
  if (svc) return <ServiceDetailPage service={svc} />;

  const loc = getLocationByPath(path);
  if (loc) return <LocationDetailPage location={loc} />;

  const guide = getGuideByPath(path);
  if (guide) return <GuideDetailPage guide={guide} />;

  return <App />;
}
