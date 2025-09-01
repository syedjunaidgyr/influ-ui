import { BaseApiClient } from './base';
import { 
  Chat, 
  Message, 
  ApiResponse, 
  PaginatedResponse 
} from '@/types';

export class ChatApi extends BaseApiClient {
  async getConversations(page = 1, limit = 20): Promise<ApiResponse<any>> {
    const response = await this.getClient().get(`/chat?page=${page}&limit=${limit}`);
    return response.data;
  }

  async listConversations(page = 1, limit = 20): Promise<ApiResponse<PaginatedResponse<Chat>>> {
    const response = await this.getClient().get(`/chat?page=${page}&limit=${limit}`);
    return response.data;
  }

  async getMessages(chatId: string, page = 1, limit = 50): Promise<ApiResponse<any>> {
    const response = await this.getClient().get(`/chat/${chatId}?page=${page}&limit=${limit}`);
    return response.data;
  }

  async getChatMessages(chatId: string, page = 1, limit = 50): Promise<ApiResponse<PaginatedResponse<Message>>> {
    const response = await this.getClient().get(`/chat/${chatId}?page=${page}&limit=${limit}`);
    return response.data;
  }

  async sendMessage(chatId: string, data: { message: string; type: string }): Promise<ApiResponse<Message>> {
    const response = await this.getClient().post(`/chat/${chatId}/messages`, data);
    return response.data;
  }

  async markAsRead(conversationId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post(`/chat/${conversationId}/read`);
    return response.data;
  }

  async archiveConversation(conversationId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post(`/chat/${conversationId}/archive`);
    return response.data;
  }

  async unarchiveConversation(conversationId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post(`/chat/${conversationId}/unarchive`);
    return response.data;
  }

  async pinConversation(conversationId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post(`/chat/${conversationId}/pin`);
    return response.data;
  }

  async unpinConversation(conversationId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post(`/chat/${conversationId}/unpin`);
    return response.data;
  }

  async muteConversation(conversationId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post(`/chat/${conversationId}/mute`);
    return response.data;
  }

  async unmuteConversation(conversationId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().post(`/chat/${conversationId}/unmute`);
    return response.data;
  }

  async deleteConversation(conversationId: string): Promise<ApiResponse<any>> {
    const response = await this.getClient().delete(`/chat/${conversationId}`);
    return response.data;
  }

  async uploadAttachment(chatId: string, file: File, type: string): Promise<ApiResponse<{ url: string }>> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    const response = await this.getClient().post(`/chat/${chatId}/attachments`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }

  async markNotificationsAsRead(data: { notificationIds: string[] }): Promise<ApiResponse<{ message: string }>> {
    const response = await this.getClient().post('/chat/notifications/mark-read', data);
    return response.data;
  }
}
