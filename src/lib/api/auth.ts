import { BaseApiClient } from './base';
import { User, ApiResponse } from '@/types';

export class AuthApi extends BaseApiClient {
  async signup(data: {
    name: string;
    email: string;
    password: string;
    role: 'brand' | 'influencer' | 'agency';
    phone: string;
  }): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await this.getClient().post('/auth/signup', data);
    return response.data;
  }

  async login(data: { email: string; password: string }): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await this.getClient().post('/auth/login', data);
    return response.data;
  }

  async logout(): Promise<ApiResponse<void>> {
    const response = await this.getClient().post('/auth/logout');
    return response.data;
  }

  async requestOTP(data: { phone: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post('/auth/otp/request', data);
    return response.data;
  }

  async verifyOTP(data: { phone: string; otp: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post('/auth/otp/verify', data);
    return response.data;
  }

  async refreshToken(data: { refreshToken: string }): Promise<ApiResponse<{ token: string }>> {
    const response = await this.getClient().post('/auth/refresh', data);
    return response.data;
  }

  async resetPassword(data: { email: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post('/auth/reset-password', data);
    return response.data;
  }
}
