import { BaseApiClient } from './base';
import { 
  InfluencerProfile, 
  Package, 
  Analytics, 
  SearchFilters, 
  SearchResult, 
  ApiResponse 
} from '@/types';

export class InfluencersApi extends BaseApiClient {
  async createInfluencerProfile(data: Partial<InfluencerProfile>): Promise<ApiResponse<InfluencerProfile>> {
    const response = await this.getClient().post('/influencers', data);
    return response.data;
  }

  async updateInfluencerProfile(influencerId: string, data: Partial<InfluencerProfile>): Promise<ApiResponse<InfluencerProfile>> {
    const response = await this.getClient().put(`/influencers/${influencerId}`, data);
    return response.data;
  }

  async getInfluencer(influencerId: string): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get(`/influencers/${influencerId}`);
    return response.data;
  }

  // Get Current User Profile
  async getCurrentProfile(): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get('/influencers/profile/me');
    return response.data;
  }

  // Update Profile
  async updateProfile(id: string, data: {
    categories?: string[];
    languages?: string[];
    city?: string;
    region?: string;
    country?: string;
    specializations?: string[];
  }): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().put(`/influencers/${id}`, data);
    return response.data;
  }

  async getInfluencerProfile(influencerId: string): Promise<ApiResponse<InfluencerProfile>> {
    const response = await this.getClient().get(`/influencers/${influencerId}`);
    return response.data;
  }



  async searchInfluencers(filters: SearchFilters, page = 1, limit = 20): Promise<ApiResponse<SearchResult>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, v));
        } else {
          params.append(key, String(value));
        }
      }
    });
    params.append('page', String(page));
    params.append('limit', String(limit));

    const response = await this.getClient().get(`/influencers?${params.toString()}`);
    return response.data;
  }

  async getInfluencerPackages(influencerId: string): Promise<ApiResponse<Package[]>> {
    const response = await this.getClient().get(`/influencers/${influencerId}/packages`);
    return response.data;
  }

  async addPackage(influencerId: string, data: Partial<Package>): Promise<ApiResponse<Package>> {
    const response = await this.getClient().post(`/influencers/${influencerId}/packages`, data);
    return response.data;
  }

  async updatePackage(influencerId: string, packageId: string, data: Partial<Package>): Promise<ApiResponse<Package>> {
    const response = await this.getClient().put(`/influencers/${influencerId}/packages/${packageId}`, data);
    return response.data;
  }

  async deletePackage(influencerId: string, packageId: string): Promise<ApiResponse<void>> {
    const response = await this.getClient().delete(`/influencers/${influencerId}/packages/${packageId}`);
    return response.data;
  }

  async submitKYC(influencerId: string, data: { kycDocuments: Record<string, unknown>[] }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/influencers/${influencerId}/verify`, data);
    return response.data;
  }

  async getInfluencerAnalytics(influencerId: string, startDate: string, endDate: string): Promise<ApiResponse<Analytics>> {
    const response = await this.getClient().get(`/influencers/${influencerId}/analytics?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  }

  async sendContactRequest(influencerId: string, data: {
    message: string;
    budget?: number;
    timeline?: number;
    requirements?: string;
  }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/influencers/${influencerId}/contact`, data);
    return response.data;
  }

  async getInfluencerReviews(influencerId: string, page = 1, limit = 10): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get(`/influencers/${influencerId}/reviews?page=${page}&limit=${limit}`);
    return response.data;
  }

  // Get Influencer Dashboard Overview
  async getDashboardOverview(): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get('/influencers/dashboard/overview');
    return response.data;
  }
}
