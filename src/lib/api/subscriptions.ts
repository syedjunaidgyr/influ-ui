import { BaseApiClient } from './base';
import { 
  SubscriptionPlan, 
  Coupon, 
  ApiResponse 
} from '@/types';

export class SubscriptionsApi extends BaseApiClient {
  async subscribeToPlan(data: { planId: string; paymentMethod: string; couponCode?: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post('/subscriptions/subscribe', data);
    return response.data;
  }

  async getSubscriptionPlans(): Promise<ApiResponse<SubscriptionPlan[]>> {
    const response = await this.getClient().get('/subscriptions/plans');
    return response.data;
  }

  async listUserSubscriptions(): Promise<ApiResponse<Record<string, unknown>[]>> {
    const response = await this.getClient().get('/subscriptions');
    return response.data;
  }

  async cancelSubscription(data: { subscriptionId: string; reason: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post('/subscriptions/cancel', data);
    return response.data;
  }

  async createCoupon(data: Record<string, unknown>): Promise<ApiResponse<Coupon>> {
    const response = await this.getClient().post('/subscriptions/coupons', data);
    return response.data;
  }

  async listCoupons(): Promise<ApiResponse<Coupon[]>> {
    const response = await this.getClient().get('/subscriptions/coupons');
    return response.data;
  }

  async validateCoupon(data: { code: string; amount: number; planId: string }): Promise<ApiResponse<{ valid: boolean; discount: number }>> {
    const response = await this.getClient().post('/subscriptions/coupons/validate', data);
    return response.data;
  }

  async updateCoupon(code: string, data: Record<string, unknown>): Promise<ApiResponse<Coupon>> {
    const response = await this.getClient().put(`/subscriptions/coupons/${code}`, data);
    return response.data;
  }

  async deleteCoupon(code: string): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().delete(`/subscriptions/coupons/${code}`);
    return response.data;
  }
}
