import { BaseApiClient } from './base';
import { 
  PaymentMethod, 
  ApiResponse 
} from '@/types';

export class PaymentsApi extends BaseApiClient {
  async createPaymentIntent(data: { orderId: string; amount: number; currency: string; paymentMethod: string }): Promise<ApiResponse<{ paymentIntent: Record<string, unknown> }>> {
    const response = await this.getClient().post('/payments/checkout', data);
    return response.data;
  }

  async getPaymentMethods(): Promise<ApiResponse<PaymentMethod[]>> {
    const response = await this.getClient().get('/payments/methods');
    return response.data;
  }

  async requestRefund(data: { orderId: string; amount: number; reason: string }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post('/payments/refund', data);
    return response.data;
  }
}
