# API Client Structure

This directory contains a modular API client structure that separates different API functionalities into logical modules.

## Structure

```
api/
├── base.ts           # Base API client with common functionality
├── auth.ts           # Authentication APIs
├── users.ts          # User management APIs
├── influencers.ts    # Influencer profile and package APIs
├── search.ts         # Search and AI recommendation APIs
├── campaigns.ts      # Campaign and proposal APIs
├── orders.ts         # Order management and wallet APIs
├── payments.ts       # Payment processing APIs
├── chat.ts           # Chat and messaging APIs
├── reviews.ts        # Review and dispute APIs
├── analytics.ts      # Analytics and reporting APIs
├── admin.ts          # Administrative APIs
├── integrations.ts   # Social media and payment gateway APIs
├── subscriptions.ts  # Subscription and coupon APIs
├── meta.ts           # Metadata and utility APIs
├── index.ts          # Main export file
└── README.md         # This file
```

## Usage

### Import the entire API client

```typescript
import api from '@/lib/api';

// Use different API modules
const user = await api.users.getCurrentUser();
const campaigns = await api.campaigns.listCampaigns();
const influencers = await api.influencers.searchInfluencers(filters);
```

### Import specific API modules

```typescript
import { AuthApi, CampaignsApi } from '@/lib/api';

const authApi = new AuthApi();
const campaignsApi = new CampaignsApi();

const user = await authApi.login({ email, password });
const campaigns = await campaignsApi.listCampaigns();
```

### Import individual classes

```typescript
import { AuthApi } from '@/lib/api/auth';
import { CampaignsApi } from '@/lib/api/campaigns';

const authApi = new AuthApi();
const campaignsApi = new CampaignsApi();
```

## Base API Client

All API modules extend the `BaseApiClient` class which provides:

- Axios instance with base configuration
- Authentication token handling
- Error interceptors (401 redirects)
- Common HTTP client functionality

## Benefits of Modular Structure

1. **Better Organization**: Related APIs are grouped together
2. **Easier Maintenance**: Each module can be updated independently
3. **Tree Shaking**: Only import what you need
4. **Better Testing**: Test individual modules in isolation
5. **Clearer Dependencies**: Each module only imports what it needs
6. **Easier Debugging**: Issues are isolated to specific modules

## Backward Compatibility

The original `api.ts` file still exists and re-exports all the new modules, so existing code will continue to work without changes.

## Adding New APIs

To add new API endpoints:

1. Identify which module they belong to
2. Add the method to the appropriate class
3. Follow the existing pattern for error handling and typing
4. Update this README if adding a new module

## Example: Adding a New Method

```typescript
// In campaigns.ts
async getCampaignStats(campaignId: string): Promise<ApiResponse<any>> {
  const response = await this.getClient().get(`/campaigns/${campaignId}/stats`);
  return response.data;
}

// Usage
const stats = await api.campaigns.getCampaignStats('campaign-123');
```
