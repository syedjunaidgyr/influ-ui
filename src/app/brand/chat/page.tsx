'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { 
  MessageCircle,
  Search,
  Plus,
  Send,
  Paperclip,
  Image,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Info,
  Archive,
  Trash2,
  Star,
  Clock,
  CheckCircle,
  Circle,
  Users,
  Filter,
  RefreshCw,
  X,
  Download,
  Eye,
  Flag,
  VolumeX,
  Volume2
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantUsername: string;
  participantAvatar: string;
  participantRole: 'influencer' | 'brand';
  lastMessage: {
    id: string;
    content: string;
    type: 'text' | 'image' | 'file';
    timestamp: string;
    senderId: string;
    read: boolean;
  };
  unreadCount: number;
  isOnline: boolean;
  lastSeen: string;
  isMuted: boolean;
  isArchived: boolean;
  isPinned: boolean;
  campaignId?: string;
  campaignTitle?: string;
  createdAt: string;
  updatedAt: string;
}

interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  content: string;
  type: 'text' | 'image' | 'file' | 'system';
  timestamp: string;
  read: boolean;
  edited: boolean;
  editedAt?: string;
  replyTo?: {
    id: string;
    content: string;
    senderName: string;
  };
  attachments?: {
    id: string;
    name: string;
    url: string;
    type: string;
    size: number;
  }[];
}

export default function ChatPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [showConversationInfo, setShowConversationInfo] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread' | 'archived' | 'pinned'>('all');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user && user.role === 'brand') {
      loadConversations();
    }
  }, [user]);

  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation.id);
      markConversationAsRead(selectedConversation.id);
    }
  }, [selectedConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadConversations = async () => {
    setLoading(true);
    try {
      const response = await api.chat.getConversations();
      if (response.success && response.data) {
        const conversationsData = response.data as Conversation[];
        setConversations(conversationsData);
        
        // Select first conversation if none selected
        if (!selectedConversation && conversationsData.length > 0) {
          setSelectedConversation(conversationsData[0]);
        }
      }
    } catch (error) {
      toast.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (conversationId: string) => {
    try {
      const response = await api.chat.getMessages(conversationId);
      if (response.success && response.data) {
        setMessages(response.data as Message[]);
      }
    } catch (error) {
      toast.error('Failed to load messages');
    }
  };

  const sendMessage = async () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const tempMessage: Message = {
      id: Date.now().toString(),
      conversationId: selectedConversation.id,
      senderId: user!.id,
      senderName: user!.name,
      content: messageInput,
      type: 'text',
      timestamp: new Date().toISOString(),
      read: false,
      edited: false
    };

    // Optimistically add message
    setMessages(prev => [...prev, tempMessage]);
    setMessageInput('');

    try {
      const response = await api.chat.sendMessage(selectedConversation.id, {
        message: messageInput,
        type: 'text'
      });
      
      if (response.success) {
        // Replace temp message with real one
        setMessages(prev => 
          prev.map(msg => 
            msg.id === tempMessage.id ? response.data : msg
          )
        );
        
        // Update conversation last message
        setConversations(prev =>
          prev.map(conv =>
            conv.id === selectedConversation.id
              ? {
                  ...conv,
                  lastMessage: {
                    ...conv.lastMessage,
                    content: messageInput,
                    timestamp: new Date().toISOString(),
                    senderId: user!.id
                  }
                }
              : conv
          )
        );
      }
    } catch (error) {
      // Remove temp message on error
      setMessages(prev => prev.filter(msg => msg.id !== tempMessage.id));
      toast.error('Failed to send message');
    }
  };

  const markConversationAsRead = async (conversationId: string) => {
    try {
      await api.chat.markAsRead(conversationId);
      setConversations(prev =>
        prev.map(conv =>
          conv.id === conversationId
            ? { ...conv, unreadCount: 0, lastMessage: { ...conv.lastMessage, read: true } }
            : conv
        )
      );
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const handleConversationAction = async (conversationId: string, action: string) => {
    try {
      switch (action) {
        case 'archive':
          await api.chat.archiveConversation(conversationId);
          toast.success('Conversation archived');
          break;
        case 'unarchive':
          await api.chat.unarchiveConversation(conversationId);
          toast.success('Conversation unarchived');
          break;
        case 'pin':
          await api.chat.pinConversation(conversationId);
          toast.success('Conversation pinned');
          break;
        case 'unpin':
          await api.chat.unpinConversation(conversationId);
          toast.success('Conversation unpinned');
          break;
        case 'mute':
          await api.chat.muteConversation(conversationId);
          toast.success('Conversation muted');
          break;
        case 'unmute':
          await api.chat.unmuteConversation(conversationId);
          toast.success('Conversation unmuted');
          break;
        case 'delete':
          await api.chat.deleteConversation(conversationId);
          toast.success('Conversation deleted');
          break;
      }
      loadConversations();
    } catch (error) {
      toast.error('Failed to perform action');
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || !selectedConversation) return;

    // Handle file upload logic here
    toast.success('File upload functionality would be implemented here');
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredConversations = conversations.filter(conv => {
    // Apply filter
    switch (filter) {
      case 'unread':
        if (conv.unreadCount === 0) return false;
        break;
      case 'archived':
        if (!conv.isArchived) return false;
        break;
      case 'pinned':
        if (!conv.isPinned) return false;
        break;
      default:
        if (conv.isArchived) return false; // Don't show archived in 'all'
    }

    // Apply search
    if (searchQuery) {
      return (
        conv.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conv.participantUsername.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conv.lastMessage.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (conv.campaignTitle && conv.campaignTitle.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    return true;
  });

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 168) { // 7 days
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  if (!user || user.role !== 'brand') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <MessageCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 flex">
      {/* Conversations Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-lg font-semibold text-gray-900">Messages</h1>
            <div className="flex items-center space-x-2">
              <button
                onClick={loadConversations}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>

          {/* Filters */}
          <div className="flex space-x-1">
            {[
              { id: 'all', label: 'All' },
              { id: 'unread', label: 'Unread' },
              { id: 'pinned', label: 'Pinned' },
              { id: 'archived', label: 'Archived' }
            ].map((filterOption) => (
              <button
                key={filterOption.id}
                onClick={() => setFilter(filterOption.id as any)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                  filter === filterOption.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {filterOption.label}
                {filterOption.id === 'unread' && conversations.filter(c => c.unreadCount > 0).length > 0 && (
                  <span className="ml-1 bg-red-500 text-white text-xs px-1 rounded-full">
                    {conversations.filter(c => c.unreadCount > 0).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <MessageCircle className="h-12 w-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm">No conversations found</p>
            </div>
          ) : (
            <div className="space-y-1 p-2">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedConversation?.id === conversation.id
                      ? 'bg-blue-50 border border-blue-200'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    {/* Avatar */}
                    <div className="relative flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-700">
                          {conversation.participantName.charAt(0)}
                        </span>
                      </div>
                      {conversation.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {conversation.participantName}
                          </h3>
                          {conversation.isPinned && (
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          )}
                          {conversation.isMuted && (
                            <VolumeX className="h-3 w-3 text-gray-400" />
                          )}
                        </div>
                        <div className="flex items-center space-x-1">
                          <span className="text-xs text-gray-500">
                            {formatTime(conversation.lastMessage.timestamp)}
                          </span>
                          {conversation.unreadCount > 0 && (
                            <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600 truncate">
                          {conversation.lastMessage.senderId === user.id && 'You: '}
                          {conversation.lastMessage.content}
                        </p>
                        {conversation.lastMessage.read ? (
                          <CheckCircle className="h-3 w-3 text-blue-500 flex-shrink-0" />
                        ) : (
                          <Circle className="h-3 w-3 text-gray-300 flex-shrink-0" />
                        )}
                      </div>

                      {conversation.campaignTitle && (
                        <p className="text-xs text-blue-600 mt-1">
                          Campaign: {conversation.campaignTitle}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">
                      {selectedConversation.participantName.charAt(0)}
                    </span>
                  </div>
                  {selectedConversation.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-medium text-gray-900">
                    {selectedConversation.participantName}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {selectedConversation.isOnline 
                      ? 'Online' 
                      : `Last seen ${formatTime(selectedConversation.lastSeen)}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                  <Phone className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                  <Video className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setShowConversationInfo(!showConversationInfo)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100"
                >
                  <Info className="h-4 w-4" />
                </button>
                <div className="relative">
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.senderId === user.id ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.senderId === user.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-900'
                  }`}
                >
                  {message.replyTo && (
                    <div className="mb-2 p-2 bg-black bg-opacity-10 rounded text-xs">
                      <p className="font-medium">{message.replyTo.senderName}</p>
                      <p className="truncate">{message.replyTo.content}</p>
                    </div>
                  )}

                  <p className="text-sm">{message.content}</p>

                  {message.attachments && message.attachments.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {message.attachments.map((attachment) => (
                        <div
                          key={attachment.id}
                          className="flex items-center space-x-2 p-2 bg-black bg-opacity-10 rounded"
                        >
                          <Paperclip className="h-3 w-3" />
                          <span className="text-xs truncate">{attachment.name}</span>
                          <button className="text-xs underline">
                            <Download className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs opacity-75">
                      {formatTime(message.timestamp)}
                    </span>
                    {message.senderId === user.id && (
                      <div className="flex items-center space-x-1">
                        {message.edited && (
                          <span className="text-xs opacity-75">edited</span>
                        )}
                        {message.read ? (
                          <CheckCircle className="h-3 w-3 opacity-75" />
                        ) : (
                          <Circle className="h-3 w-3 opacity-75" />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
                multiple
                accept="image/*,.pdf,.doc,.docx"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                <Image className="h-4 w-4" />
              </button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600">
                  <Smile className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={sendMessage}
                disabled={!messageInput.trim()}
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No conversation selected</h3>
            <p className="text-gray-500">Choose a conversation from the sidebar to start messaging.</p>
          </div>
        </div>
      )}

      {/* Conversation Info Sidebar */}
      {showConversationInfo && selectedConversation && (
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">Conversation Info</h3>
              <button
                onClick={() => setShowConversationInfo(false)}
                className="p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Participant Info */}
            <div className="text-center">
              <div className="h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-medium text-gray-700">
                  {selectedConversation.participantName.charAt(0)}
                </span>
              </div>
              <h4 className="text-lg font-medium text-gray-900">
                {selectedConversation.participantName}
              </h4>
              <p className="text-sm text-gray-500">@{selectedConversation.participantUsername}</p>
              <p className="text-sm text-gray-500 capitalize">{selectedConversation.participantRole}</p>
            </div>

            {/* Campaign Info */}
            {selectedConversation.campaignId && (
              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-2">Related Campaign</h5>
                <Link
                  href={`/campaigns/${selectedConversation.campaignId}`}
                  className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <p className="text-sm font-medium text-blue-900">
                    {selectedConversation.campaignTitle}
                  </p>
                  <p className="text-xs text-blue-600">View campaign details</p>
                </Link>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={() => handleConversationAction(selectedConversation.id, selectedConversation.isPinned ? 'unpin' : 'pin')}
                className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
              >
                <Star className={`h-4 w-4 mr-3 ${selectedConversation.isPinned ? 'text-yellow-500 fill-current' : ''}`} />
                {selectedConversation.isPinned ? 'Unpin' : 'Pin'} Conversation
              </button>
              
              <button
                onClick={() => handleConversationAction(selectedConversation.id, selectedConversation.isMuted ? 'unmute' : 'mute')}
                className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
              >
                {selectedConversation.isMuted ? (
                  <Volume2 className="h-4 w-4 mr-3" />
                ) : (
                  <VolumeX className="h-4 w-4 mr-3" />
                )}
                {selectedConversation.isMuted ? 'Unmute' : 'Mute'} Conversation
              </button>
              
              <button
                onClick={() => handleConversationAction(selectedConversation.id, 'archive')}
                className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
              >
                <Archive className="h-4 w-4 mr-3" />
                Archive Conversation
              </button>
              
              <button className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                <Flag className="h-4 w-4 mr-3" />
                Report User
              </button>
              
              <button
                onClick={() => handleConversationAction(selectedConversation.id, 'delete')}
                className="w-full flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md"
              >
                <Trash2 className="h-4 w-4 mr-3" />
                Delete Conversation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
