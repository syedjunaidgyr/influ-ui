import { BaseApiClient } from './base';
import { User, ApiResponse } from '@/types';

export class UsersApi extends BaseApiClient {
  async getCurrentUser(): Promise<ApiResponse<User>> {
    const response = await this.getClient().get('/users/me');
    return response.data;
  }

  async updateUserProfile(userId: string, data: Partial<User>): Promise<ApiResponse<User>> {
    const response = await this.getClient().put(`/users/${userId}`, data);
    return response.data;
  }

  async getUserProfile(userId: string): Promise<ApiResponse<User>> {
    const response = await this.getClient().get(`/users/${userId}`);
    return response.data;
  }
}
