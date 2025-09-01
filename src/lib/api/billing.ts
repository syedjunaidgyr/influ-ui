import { BaseApiClient } from './base';
import { ApiResponse } from '../types/api';

export class BillingApi extends BaseApiClient {
  // Billing Overview
  async getBillingOverview(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/billing/overview');
    return response.data;
  }

  // Subscription Management
  async updateSubscription(data: { plan: string; monthlyBudget?: number }): Promise<ApiResponse<any>> {
    const response = await this.getClient().put('/billing/subscription', data);
    return response.data;
  }

  async cancelSubscription(): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/billing/subscription/cancel');
    return response.data;
  }

  async subscribe(data: { planId: string; paymentMethod: string }): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/subscriptions/subscribe', data);
    return response.data;
  }

  // Invoices
  async getInvoices(params?: { page?: number; limit?: number }): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/billing/invoices', { params });
    return response.data;
  }

  async downloadInvoice(invoiceId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().get(`/billing/invoices/${invoiceId}/download`);
    return response.data;
  }

  // Payment Methods
  async getPaymentMethods(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/billing/payment-methods');
    return response.data;
  }

  async addPaymentMethod(data: { paymentMethodId: string; isDefault: boolean }): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/billing/payment-methods', data);
    return response.data;
  }

  async removePaymentMethod(paymentMethodId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().delete(`/billing/payment-methods/${paymentMethodId}`);
    return response.data;
  }

  async setDefaultPaymentMethod(paymentMethodId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().put(`/billing/payment-methods/${paymentMethodId}/default`);
    return response.data;
  }

  // Usage Analytics
  async getUsageAnalytics(params?: { startDate?: string; endDate?: string }): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/billing/usage', { params });
    return response.data;
  }
}
