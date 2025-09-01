import { BaseApiClient } from './base';
import { 
  User, 
  ApiResponse, 
  PaginatedResponse 
} from '@/types';

export class AdminApi extends BaseApiClient {
  async listUsers(filters: Record<string, unknown> = {}, page = 1, limit = 20): Promise<ApiResponse<PaginatedResponse<User>>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
    params.append('page', String(page));
    params.append('limit', String(limit));

    const response = await this.getClient().get(`/admin/users?${params.toString()}`);
    return response.data;
  }

  async verifyUser(userId: string, data: Record<string, unknown>): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().put(`/admin/users/${userId}/verify`, data);
    return response.data;
  }

  async getAdminDashboard(): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get('/admin/dashboard');
    return response.data;
  }

  async getFinancialReports(startDate: string, endDate: string): Promise<ApiResponse<Record<string, unknown>>> {
    const response = await this.getClient().get(`/admin/financials?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  }

  async updatePlatformSettings(data: Record<string, unknown>): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().put('/admin/settings', data);
    return response.data;
  }

  async suspendUser(userId: string, data: { reason: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/admin/users/${userId}/suspend`, data);
    return response.data;
  }

  async activateUser(userId: string): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/admin/users/${userId}/activate`);
    return response.data;
  }

  async getFraudFlags(filters: Record<string, unknown> = {}, page = 1, limit = 20): Promise<ApiResponse<PaginatedResponse<Record<string, unknown>>>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
    params.append('page', String(page));
    params.append('limit', String(limit));

    const response = await this.getClient().get(`/admin/fraud/flags?${params.toString()}`);
    return response.data;
  }

  async takeActionOnFraudFlag(flagId: string, data: Record<string, unknown>): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/admin/fraud/flags/${flagId}/action`, data);
    return response.data;
  }
}
