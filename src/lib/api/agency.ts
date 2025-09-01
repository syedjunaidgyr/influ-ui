import { BaseApiClient } from './base';
import { ApiResponse } from '../types/api';

export class AgencyApi extends BaseApiClient {
  // Agency Dashboard
  async getDashboard(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/agency/dashboard');
    return response.data;
  }

  async getAnalytics(params?: { startDate?: string; endDate?: string }): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/agency/analytics', { params });
    return response.data;
  }

  // Brand Management
  async addBrand(data: { brandId: number; role: string }): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/agency/brands', data);
    return response.data;
  }

  async getBrands(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/agency/brands');
    return response.data;
  }

  async removeBrand(brandId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().delete(`/agency/brands/${brandId}`);
    return response.data;
  }

  async updateBrandRole(brandId: string, role: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().put(`/agency/brands/${brandId}`, { role });
    return response.data;
  }

  // Team Management
  async getTeamMembers(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/agency/team');
    return response.data;
  }

  async addTeamMember(data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/agency/team', data);
    return response.data;
  }

  async updateTeamMember(memberId: string, data: any): Promise<ApiResponse<any>> {
    const response = await this.getClient().put(`/agency/team/${memberId}`, data);
    return response.data;
  }

  async removeTeamMember(memberId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().delete(`/agency/team/${memberId}`);
    return response.data;
  }
}
