import { BaseApiClient } from './base';
import { ApiResponse } from '../../types';

export class IntegrationsApi extends BaseApiClient {
  // Social Media Quick Connect
  async quickConnectSocial(socialHandle: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/integrations/social/quick-connect', {
      socialHandle
    });
    return response.data;
  }

  // Social Media Quick Sync
  async quickSyncSocial(socialHandle: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/integrations/social/quick-sync', {
      socialHandle
    });
    return response.data;
  }

  // Sync All Connected Accounts
  async syncAllAccounts(forceRefresh = false): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/integrations/social/sync', {
      forceRefresh
    });
    return response.data;
  }

  // Sync Specific Platform
  async syncSpecificPlatform(platform: string, forceRefresh = false): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/integrations/social/sync', {
      platform,
      forceRefresh
    });
    return response.data;
  }

  // Refresh Profile from All Social Media
  async refreshProfile(forceRefresh = false): Promise<ApiResponse<any>> {
    const response = await this.getClient().post('/integrations/social/refresh-profile', {
      forceRefresh
    });
    return response.data;
  }

  // Get Connected Accounts
  async getConnectedAccounts(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/integrations/social/accounts');
    return response.data;
  }

  // Get Platform Information
  async getPlatforms(): Promise<ApiResponse<any>> {
    const response = await this.getClient().get('/integrations/social/platforms');
    return response.data;
  }

  // Disconnect Social Account
  async disconnectAccount(accountId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().delete(`/integrations/social/accounts/${accountId}`);
    return response.data;
  }
}
