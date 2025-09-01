import { BaseApiClient } from './base';
import { 
  Category, 
  Language, 
  City, 
  Platform, 
  ApiResponse 
} from '@/types';

export class MetaApi extends BaseApiClient {
  async getCategories(): Promise<ApiResponse<Category[]>> {
    const response = await this.getClient().get('/meta/categories');
    return response.data;
  }

  async getLanguages(): Promise<ApiResponse<Language[]>> {
    const response = await this.getClient().get('/meta/languages');
    return response.data;
  }

  async getCities(): Promise<ApiResponse<City[]>> {
    const response = await this.getClient().get('/meta/cities');
    return response.data;
  }

  async getPlatforms(): Promise<ApiResponse<Platform[]>> {
    const response = await this.getClient().get('/meta/platforms');
    return response.data;
  }

  async getRegions(): Promise<ApiResponse<Record<string, unknown>[]>> {
    const response = await this.getClient().get('/meta/regions');
    return response.data;
  }

  async getCountries(): Promise<ApiResponse<Record<string, unknown>[]>> {
    const response = await this.getClient().get('/meta/countries');
    return response.data;
  }

  async healthCheck(): Promise<ApiResponse<{ status: string; timestamp: string }>> {
    const response = await this.getClient().get('/health');
    return response.data;
  }
}
