export { AuthApi } from './auth';
export { UsersApi } from './users';
export { InfluencersApi } from './influencers';
export { SearchApi } from './search';
export { CampaignsApi } from './campaigns';
export { OrdersApi } from './orders';
export { PaymentsApi } from './payments';
export { ChatApi } from './chat';
export { ReviewsApi } from './reviews';
export { AnalyticsApi } from './analytics';
export { AdminApi } from './admin';
export { IntegrationsApi } from './integrations';
export { SubscriptionsApi } from './subscriptions';
export { MetaApi } from './meta';
export { BrandsApi } from './brands';
export { AgencyApi } from './agency';
export { BillingApi } from './billing';

// Create instances of all API classes
import { AuthApi } from './auth';
import { UsersApi } from './users';
import { InfluencersApi } from './influencers';
import { SearchApi } from './search';
import { CampaignsApi } from './campaigns';
import { OrdersApi } from './orders';
import { PaymentsApi } from './payments';
import { ChatApi } from './chat';
import { ReviewsApi } from './reviews';
import { AnalyticsApi } from './analytics';
import { AdminApi } from './admin';
import { IntegrationsApi } from './integrations';
import { SubscriptionsApi } from './subscriptions';
import { MetaApi } from './meta';
import { BrandsApi } from './brands';
import { AgencyApi } from './agency';
import { BillingApi } from './billing';

// Export a unified API client object
export const api = {
  auth: new AuthApi(),
  users: new UsersApi(),
  influencers: new InfluencersApi(),
  search: new SearchApi(),
  campaigns: new CampaignsApi(),
  orders: new OrdersApi(),
  payments: new PaymentsApi(),
  chat: new ChatApi(),
  reviews: new ReviewsApi(),
  analytics: new AnalyticsApi(),
  admin: new AdminApi(),
  integrations: new IntegrationsApi(),
  subscriptions: new SubscriptionsApi(),
  meta: new MetaApi(),
  brands: new BrandsApi(),
  agency: new AgencyApi(),
  billing: new BillingApi(),
};

// Default export for backward compatibility
export default api;
