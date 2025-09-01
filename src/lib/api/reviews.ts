import { BaseApiClient } from './base';
import { 
  Review, 
  Dispute, 
  ApiResponse, 
  PaginatedResponse 
} from '@/types';

export class ReviewsApi extends BaseApiClient {
  async submitOrderReview(orderId: string, data: { rating: number; comment: string; tags: string[] }): Promise<ApiResponse<Review>> {
    const response = await this.getClient().post(`/orders/${orderId}/rate`, data);
    return response.data;
  }

  async getInfluencerReviews(influencerId: string, page = 1, limit = 10): Promise<ApiResponse<any>> {
    const response = await this.getClient().get(`/influencers/${influencerId}/reviews?page=${page}&limit=${limit}`);
    return response.data;
  }

  async openDispute(data: { orderId: string; reason: string; description: string; evidence: string[] }): Promise<ApiResponse<Dispute>> {
    const response = await this.getClient().post('/reviews/disputes', data);
    return response.data;
  }

  async getDispute(disputeId: string): Promise<ApiResponse<Dispute>> {
    const response = await this.getClient().get(`/reviews/disputes/${disputeId}`);
    return response.data;
  }

  async listDisputes(filters: Record<string, unknown> = {}, page = 1, limit = 20): Promise<ApiResponse<PaginatedResponse<Dispute>>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
    params.append('page', String(page));
    params.append('limit', String(limit));

    const response = await this.getClient().get(`/reviews/disputes?${params.toString()}`);
    return response.data;
  }

  async respondToDispute(disputeId: string, data: { response: string; evidence: string[] }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/reviews/disputes/${disputeId}/respond`, data);
    return response.data;
  }
}
