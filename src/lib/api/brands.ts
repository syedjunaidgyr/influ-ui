import { BaseApiClient } from './base';
import { ApiResponse } from '../types/api';

export class BrandsApi extends BaseApiClient {
  // Dashboard
  async getDashboard(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/brands/dashboard');
    return response.data;
  }

  async getAnalytics(params?: { startDate?: string; endDate?: string }): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/brands/analytics', { params });
    return response.data;
  }

  // Search & Discovery
  async searchInfluencers(params?: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/brands/search', { params });
    return response.data;
  }

  async saveSearch(data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/brands/saved-searches', data);
    return response.data;
  }

  async getSavedSearches(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/brands/saved-searches');
    return response.data;
  }

  // Shortlist Management
  async addToShortlist(data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/brands/shortlist', data);
    return response.data;
  }

  async getShortlist(params?: { listName?: string; page?: number; limit?: number }): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/brands/shortlist', { params });
    return response.data;
  }

  async removeFromShortlist(itemId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().delete(`/brands/shortlist/${itemId}`);
    return response.data;
  }

  async updateShortlistItem(itemId: string, data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().put(`/brands/shortlist/${itemId}`, data);
    return response.data;
  }

  // Email Templates
  async createEmailTemplate(data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/brands/email-templates', data);
    return response.data;
  }

  async getEmailTemplates(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/brands/email-templates');
    return response.data;
  }

  async updateEmailTemplate(templateId: string, data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().put(`/brands/email-templates/${templateId}`, data);
    return response.data;
  }

  async deleteEmailTemplate(templateId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().delete(`/brands/email-templates/${templateId}`);
    return response.data;
  }

  // Bulk Outreach
  async createBulkOutreach(data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/brands/bulk-outreach', data);
    return response.data;
  }

  async getBulkOutreach(params?: { page?: number; limit?: number }): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/brands/bulk-outreach', { params });
    return response.data;
  }

  async updateBulkOutreach(campaignId: string, data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().put(`/brands/bulk-outreach/${campaignId}`, data);
    return response.data;
  }

  async deleteBulkOutreach(campaignId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().delete(`/brands/bulk-outreach/${campaignId}`);
    return response.data;
  }

  // Campaign Management
  async getBrandCampaigns(params?: { status?: string; page?: number; limit?: number }): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/brands/campaigns', { params });
    return response.data;
  }
}
