import { BaseApiClient } from './base';
import { ApiResponse } from '@/types';

export class AnalyticsApi extends BaseApiClient {
  async getCampaignAnalytics(campaignId: string, startDate: string, endDate: string): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get(`/analytics/campaign/${campaignId}?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  }

  async getInfluencerAudienceAnalytics(influencerId: string): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get(`/analytics/influencer/${influencerId}/audience`);
    return response.data;
  }

  async getPlatformOverviewAnalytics(startDate: string, endDate: string): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get(`/analytics/platform/overview?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  }

  async generateReport(data: { type: string; filters: Record<string, unknown>; format: string }): Promise<ApiResponse<{ reportUrl: string }>> {
    const response = await this.getClient().post('/analytics/run-report', data);
    return response.data;
  }

  async getROIPrediction(params: { budget: number; category: string; platforms: string; targetAudience: string; duration: number }): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get('/analytics/predict', { params });
    return response.data;
  }
}
