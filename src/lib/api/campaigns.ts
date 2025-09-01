import { BaseApiClient } from './base';
import { 
  Campaign, 
  Proposal, 
  ApiResponse, 
  PaginatedResponse 
} from '@/types';

export class CampaignsApi extends BaseApiClient {
  async createCampaign(data: Partial<Campaign>): Promise<ApiResponse<Campaign>> {
    const response = await this.getClient().post('/campaigns', data);
    return response.data;
  }

  async getCampaign(campaignId: string): Promise<ApiResponse<Campaign>> {
    const response = await this.getClient().get(`/campaigns/${campaignId}`);
    return response.data;
  }

  async listCampaigns(filters: Record<string, unknown> = {}, page = 1, limit = 20): Promise<ApiResponse<PaginatedResponse<Campaign>>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
    params.append('page', String(page));
    params.append('limit', String(limit));

    const response = await this.getClient().get(`/campaigns?${params.toString()}`);
    return response.data;
  }

  async getCampaignInfluencers(campaignId: string): Promise<ApiResponse<any[]>> {
    const response = await this.getClient().get(`/campaigns/${campaignId}/influencers`);
    return response.data;
  }

  async inviteInfluencers(campaignId: string, data: { influencerIds: string[]; message: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/campaigns/${campaignId}/invite`, data);
    return response.data;
  }

  async submitProposal(campaignId: string, data: Partial<Proposal>): Promise<ApiResponse<Proposal>> {
    const response = await this.getClient().post(`/campaigns/${campaignId}/proposals`, data);
    return response.data;
  }

  async getCampaignProposals(campaignId: string): Promise<ApiResponse<Proposal[]>> {
    const response = await this.getClient().get(`/campaigns/${campaignId}/proposals`);
    return response.data;
  }

  async acceptProposal(campaignId: string, data: { proposalId: string; message: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/campaigns/${campaignId}/accept-proposal`, data);
    return response.data;
  }

  async declineProposal(campaignId: string, data: { proposalId: string; message: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/campaigns/${campaignId}/decline-proposal`, data);
    return response.data;
  }
}
