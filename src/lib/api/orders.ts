import { BaseApiClient } from './base';
import { 
  Order, 
  Wallet, 
  ApiResponse, 
  PaginatedResponse 
} from '@/types';

export class OrdersApi extends BaseApiClient {
  async createOrder(data: Partial<Order>): Promise<ApiResponse<Order>> {
    const response = await this.getClient().post('/orders', data);
    return response.data;
  }

  async getOrder(orderId: string): Promise<ApiResponse<Order>> {
    const response = await this.getClient().get(`/orders/${orderId}`);
    return response.data;
  }

  async listOrders(filters: Record<string, unknown> = {}, page = 1, limit = 20): Promise<ApiResponse<PaginatedResponse<Order>>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
    params.append('page', String(page));
    params.append('limit', String(limit));

    const response = await this.getClient().get(`/orders?${params.toString()}`);
    return response.data;
  }

  async payForOrder(orderId: string, data: { paymentMethod: string; saveMethod?: boolean }): Promise<ApiResponse<{ paymentIntent: Record<string, unknown> }>> {
    const response = await this.getClient().post(`/orders/${orderId}/pay`, data);
    return response.data;
  }

  async markOrderAsDelivered(orderId: string, data: { deliverables: Record<string, unknown>[]; notes?: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/orders/${orderId}/mark-delivered`, data);
    return response.data;
  }

  // Get all orders (for brand/agency users)
  async getOrders(params?: { status?: string; page?: number; limit?: number }): Promise<ApiResponse<any>> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, String(value));
        }
      });
    }
    const response = await this.getClient().get(`/orders${searchParams.toString() ? '?' + searchParams.toString() : ''}`);
    return response.data;
  }

  async approveOrder(orderId: string): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/orders/${orderId}/approve`);
    return response.data;
  }

  async requestRevision(orderId: string, data: { reason: string; requirements: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/orders/${orderId}/request-revision`, data);
    return response.data;
  }

  async payOrder(orderId: string, data: { paymentMethod: string; saveMethod?: boolean; couponCode?: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/orders/${orderId}/pay`, data);
    return response.data;
  }

  async cancelOrder(orderId: string): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/orders/${orderId}/cancel`);
    return response.data;
  }

  async cancelOrder(orderId: string, data: { reason: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post(`/orders/${orderId}/cancel`, data);
    return response.data;
  }

  async getWalletBalance(): Promise<ApiResponse<Wallet>> {
    const response = await this.getClient().get('/orders/wallet');
    return response.data;
  }

  async requestPayout(data: { amount: number; method: string; accountDetails: Record<string, unknown> }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post('/orders/payouts', data);
    return response.data;
  }

  async generateInvoice(orderId: string): Promise<ApiResponse<{ invoiceUrl: string }>> {
    const response = await this.getClient().get(`/orders/invoices/${orderId}`);
    return response.data;
  }
}
