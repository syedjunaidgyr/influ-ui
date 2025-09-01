import { BaseApiClient } from './base';
import { 
  InfluencerProfile, 
  SearchResult,
  ApiResponse 
} from '@/types';

export class SearchApi extends BaseApiClient {
  async unifiedSearch(query: string, filters: Record<string, unknown>, page = 1, limit = 20): Promise<ApiResponse<SearchResult>> {
    const response = await this.getClient().get('/search', {
      params: { q: query, filters: JSON.stringify(filters), page, limit }
    });
    return response.data;
  }

  async getAIRecommendations(data: {
    brief_title: string;
    brief_description: string;
    target_countries: string[];
    languages: string[];
    budget: number;
    deliverables: string[];
    platforms: string[];
    category: string;
  }): Promise<ApiResponse<InfluencerProfile[]>> {
    const response = await this.getClient().post('/search/recommendations', data);
    return response.data;
  }

  async findLookalikeInfluencers(influencerId: string): Promise<ApiResponse<InfluencerProfile[]>> {
    const response = await this.getClient().get(`/search/lookalike/${influencerId}`);
    return response.data;
  }

  async runFakeFollowerAudit(data: { influencerId: string; platform: string }): Promise<ApiResponse<{ score: number; details: Record<string, unknown> }>> {
    const response = await this.getClient().post('/search/fake-follower-audit', data);
    return response.data;
  }
}
