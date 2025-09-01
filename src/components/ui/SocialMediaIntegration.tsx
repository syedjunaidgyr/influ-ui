'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { 
  Instagram, 
  Youtube, 
  Twitter, 
  Linkedin, 
  Facebook,
  Link as LinkIcon,
  RefreshCw,
  CheckCircle,
  XCircle,
  Loader2,
  Plus,
  Trash2,
  AlertCircle,
  LucideIcon,
  ExternalLink,
  Settings,
  BarChart3,
  Users,
  TrendingUp
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface SocialAccount {
  id: string;
  platform: string;
  username: string;
  platformUserId: string;
  connectedAt: string;
  lastSyncAt: string;
  syncStatus: string;
  syncError: string | null;
  hasValidToken: boolean;
  accountData: {
    title?: string;
    name?: string;
    lastSync: string;
    platform: string;
    username: string;
    verified: boolean;
    engagement?: number;
    subscribers?: number;
    followers?: number;
    totalViews?: number;
    videoCount?: number;
    posts?: number;
    description?: string;
    recentVideos?: Array<{
      id: { kind: string; videoId: string };
      snippet: {
        title: string;
        thumbnails: Record<string, { url: string; width: number; height: number }>;
        description: string;
        publishedAt: string;
      };
    }>;
    recentPosts?: Array<{
      id: string;
      message: string;
      created_time: string;
    }>;
  };
  isPrimary: boolean;
}

interface PlatformStats {
  followers: number;
  engagement: number;
  posts: number;
  verified: boolean;
}

interface ConnectedAccountsResponse {
  connectedAccounts: SocialAccount[];
  platformStats: Record<string, PlatformStats>;
  totalConnected: number;
  needsSync: number;
}

interface PlatformInfo {
  name: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  placeholder: string;
}

const PLATFORMS: PlatformInfo[] = [
  { 
    name: 'instagram', 
    icon: Instagram, 
    color: 'text-pink-600', 
    bgColor: 'bg-gradient-to-br from-pink-500 to-purple-600',
    placeholder: 'instagram_username' 
  },
  { 
    name: 'youtube', 
    icon: Youtube, 
    color: 'text-red-600', 
    bgColor: 'bg-gradient-to-br from-red-500 to-red-700',
    placeholder: 'https://youtube.com/channel/...' 
  },
  { 
    name: 'twitter', 
    icon: Twitter, 
    color: 'text-blue-600', 
    bgColor: 'bg-gradient-to-br from-blue-500 to-blue-600',
    placeholder: 'twitter_username' 
  },
  { 
    name: 'facebook', 
    icon: Facebook, 
    color: 'text-blue-700', 
    bgColor: 'bg-gradient-to-br from-blue-600 to-blue-800',
    placeholder: 'facebook_username' 
  },
  { 
    name: 'linkedin', 
    icon: Linkedin, 
    color: 'text-blue-800', 
    bgColor: 'bg-gradient-to-br from-blue-700 to-blue-900',
    placeholder: 'linkedin_username' 
  }
];

export default function SocialMediaIntegration() {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [platformStats, setPlatformStats] = useState<Record<string, PlatformStats>>({});
  const [totalConnected, setTotalConnected] = useState(0);
  const [needsSync, setNeedsSync] = useState(0);
  const [platforms, setPlatforms] = useState<{ name: string; supported: boolean }[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [syncing, setSyncing] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [showConnectForm, setShowConnectForm] = useState(false);
  const [connectForm, setConnectForm] = useState({
    platform: '',
    handle: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [accountsResponse, platformsResponse] = await Promise.all([
        api.integrations.getConnectedAccounts(),
        api.integrations.getPlatforms()
      ]);

      if (accountsResponse.success) {
        const data = accountsResponse.data as ConnectedAccountsResponse;
        setAccounts(data.connectedAccounts || []);
        setPlatformStats(data.platformStats || {});
        setTotalConnected(data.totalConnected || 0);
        setNeedsSync(data.needsSync || 0);
      }

      if (platformsResponse.success) {
        setPlatforms(platformsResponse.data || []);
      }
    } catch (error) {
      toast.error('Failed to load social media data');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickConnect = async (platform: string, handle: string) => {
    setConnecting(platform);
    try {
      const response = await api.integrations.quickConnectSocial(handle);
      if (response.success) {
        toast.success(`${platform} account connected successfully!`);
        loadData();
      } else {
        toast.error(response.message || 'Failed to connect account');
      }
    } catch (error) {
      toast.error('Failed to connect account');
    } finally {
      setConnecting(null);
    }
  };

  const handleQuickSync = async (platform: string, handle: string) => {
    setSyncing(platform);
    try {
      const response = await api.integrations.quickSyncSocial(handle);
      if (response.success) {
        toast.success(`${platform} data synced successfully!`);
        loadData();
      } else {
        toast.error(response.message || 'Failed to sync data');
      }
    } catch (error) {
      toast.error('Failed to sync data');
    } finally {
      setSyncing(null);
    }
  };

  const handleSyncAll = async (forceRefresh = false) => {
    setRefreshing(true);
    try {
      const response = await api.integrations.syncAllAccounts(forceRefresh);
      if (response.success) {
        toast.success('All accounts synced successfully!');
        loadData();
      } else {
        toast.error(response.message || 'Failed to sync accounts');
      }
    } catch (error) {
      toast.error('Failed to sync accounts');
    } finally {
      setRefreshing(false);
    }
  };

  const handleRefreshProfile = async (forceRefresh = false) => {
    setRefreshing(true);
    try {
      const response = await api.integrations.refreshProfile(forceRefresh);
      if (response.success) {
        toast.success('Profile refreshed from social media!');
        loadData();
      } else {
        toast.error(response.message || 'Failed to refresh profile');
      }
    } catch (error) {
      toast.error('Failed to refresh profile');
    } finally {
      setRefreshing(false);
    }
  };

  const handleDisconnect = async (accountId: string) => {
    try {
      const response = await api.integrations.disconnectAccount(accountId);
      if (response.success) {
        toast.success('Account disconnected successfully!');
        loadData();
      } else {
        toast.error(response.message || 'Failed to disconnect account');
      }
    } catch (error) {
      toast.error('Failed to disconnect account');
    }
  };

  const handleConnectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!connectForm.platform || !connectForm.handle) {
      toast.error('Please fill in all fields');
      return;
    }

    await handleQuickConnect(connectForm.platform, connectForm.handle);
    setConnectForm({ platform: '', handle: '' });
    setShowConnectForm(false);
  };

  const getPlatformIcon = (platform: string) => {
    const platformInfo = PLATFORMS.find(p => p.name === platform);
    return platformInfo ? platformInfo.icon : LinkIcon;
  };

  const getPlatformColor = (platform: string) => {
    const platformInfo = PLATFORMS.find(p => p.name === platform);
    return platformInfo ? platformInfo.color : 'text-gray-600';
  };

  const getPlatformBgColor = (platform: string) => {
    const platformInfo = PLATFORMS.find(p => p.name === platform);
    return platformInfo ? platformInfo.bgColor : 'bg-gray-500';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-purple-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading your social media accounts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Social Media Integration</h3>
          <p className="text-gray-600 mt-1">Connect and manage your social media accounts for better campaign matching</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleSyncAll(false)}
            disabled={refreshing}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
          >
            {refreshing ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4 mr-2" />
            )}
            Sync All
          </button>
          <button
            onClick={() => setShowConnectForm(true)}
            className="inline-flex items-center px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Plus className="h-4 w-4 mr-2" />
            Connect Account
          </button>
        </div>
      </div>

      {/* Connect Form Modal */}
      {showConnectForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-xl font-bold text-gray-900">Connect Social Media</h4>
              <button
                onClick={() => setShowConnectForm(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XCircle className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleConnectSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Choose Platform</label>
                <div className="grid grid-cols-2 gap-3">
                  {PLATFORMS.map((platform) => (
                    <button
                      key={platform.name}
                      type="button"
                      onClick={() => setConnectForm(prev => ({ ...prev, platform: platform.name }))}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                        connectForm.platform === platform.name
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`w-8 h-8 ${platform.bgColor} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                        <platform.icon className="h-5 w-5 text-white" />
                      </div>
                      <p className="text-sm font-medium text-gray-900 capitalize">{platform.name}</p>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Handle or URL</label>
                <input
                  type="text"
                  value={connectForm.handle}
                  onChange={(e) => setConnectForm(prev => ({ ...prev, handle: e.target.value }))}
                  placeholder={connectForm.platform ? PLATFORMS.find(p => p.name === connectForm.platform)?.placeholder : 'Enter your handle or profile URL'}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200"
                  required
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowConnectForm(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={connecting !== null || !connectForm.platform || !connectForm.handle}
                  className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {connecting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <LinkIcon className="h-4 w-4 mr-2" />
                      Connect Account
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Connected Accounts */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xl font-bold text-gray-900">Connected Accounts</h4>
              <p className="text-gray-600 mt-1">{totalConnected} accounts connected</p>
            </div>
            <button
              onClick={() => handleRefreshProfile(false)}
              disabled={refreshing}
              className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {refreshing ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Refresh Profile
            </button>
          </div>
        </div>

        <div className="p-6">
          {accounts.length > 0 ? (
            <div className="space-y-4">
              {accounts.map((account) => {
                const Icon = getPlatformIcon(account.platform);
                const bgColor = getPlatformBgColor(account.platform);
                
                return (
                  <div key={account.id} className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 ${bgColor} rounded-xl flex items-center justify-center shadow-lg`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h5 className="text-lg font-semibold text-gray-900">{account.username}</h5>
                            {account.accountData.verified && (
                              <div className="flex items-center space-x-1 px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                                <CheckCircle className="h-3 w-3" />
                                <span>Verified</span>
                              </div>
                            )}
                            <span className="text-sm text-gray-500 capitalize bg-gray-100 px-2 py-1 rounded-md">
                              {account.platform}
                            </span>
                          </div>
                          
                          <div className="flex items-center space-x-6 text-sm text-gray-600">
                            {account.accountData.subscribers && (
                              <div className="flex items-center space-x-1">
                                <Users className="h-4 w-4" />
                                <span>{account.accountData.subscribers.toLocaleString()} subscribers</span>
                              </div>
                            )}
                            {account.accountData.followers && (
                              <div className="flex items-center space-x-1">
                                <Users className="h-4 w-4" />
                                <span>{account.accountData.followers.toLocaleString()} followers</span>
                              </div>
                            )}
                            {account.accountData.engagement && (
                              <div className="flex items-center space-x-1">
                                <TrendingUp className="h-4 w-4" />
                                <span>{account.accountData.engagement.toFixed(1)}% engagement</span>
                              </div>
                            )}
                            {account.lastSyncAt && (
                              <div className="flex items-center space-x-1">
                                <RefreshCw className="h-4 w-4" />
                                <span>Synced {new Date(account.lastSyncAt).toLocaleDateString()}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleQuickSync(account.platform, account.username)}
                          disabled={syncing === account.platform}
                          className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-200 transition-all duration-200 disabled:opacity-50"
                        >
                          {syncing === account.platform ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <RefreshCw className="h-4 w-4 mr-2" />
                          )}
                          Sync
                        </button>
                        <button
                          onClick={() => handleDisconnect(account.id)}
                          className="inline-flex items-center px-4 py-2 bg-red-100 text-red-700 text-sm font-medium rounded-lg hover:bg-red-200 transition-all duration-200"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Disconnect
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <LinkIcon className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No connected accounts</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Connect your social media accounts to automatically sync your profile data and get better campaign recommendations
              </p>
              <button
                onClick={() => setShowConnectForm(true)}
                className="inline-flex items-center px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Plus className="h-5 w-5 mr-2" />
                Connect Your First Account
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button
          onClick={() => handleSyncAll(true)}
          disabled={refreshing}
          className="group p-6 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-200 disabled:opacity-50 text-left"
        >
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
            <RefreshCw className="h-6 w-6 text-white" />
          </div>
          <h4 className="font-semibold text-blue-900 mb-2">Force Sync All</h4>
          <p className="text-sm text-blue-700">Refresh all account data with latest information</p>
        </button>
        
        <button
          onClick={() => handleRefreshProfile(true)}
          disabled={refreshing}
          className="group p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-xl hover:from-emerald-100 hover:to-emerald-200 transition-all duration-200 disabled:opacity-50 text-left"
        >
          <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <h4 className="font-semibold text-emerald-900 mb-2">Force Profile Refresh</h4>
          <p className="text-sm text-emerald-700">Update your profile with latest social media data</p>
        </button>

        <button
          onClick={() => setShowConnectForm(true)}
          className="group p-6 bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all duration-200 text-left"
        >
          <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
            <Plus className="h-6 w-6 text-white" />
          </div>
          <h4 className="font-semibold text-purple-900 mb-2">Add New Account</h4>
          <p className="text-sm text-purple-700">Connect another social media platform</p>
        </button>
      </div>

      {/* Platform Statistics */}
      {Object.keys(platformStats).length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h4 className="text-xl font-bold text-gray-900">Platform Statistics</h4>
            <p className="text-gray-600 mt-1">Overview of your social media performance</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(platformStats).map(([platform, stats]) => {
                const Icon = getPlatformIcon(platform);
                const bgColor = getPlatformBgColor(platform);
                
                return (
                  <div key={platform} className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 capitalize">{platform}</h5>
                        {stats.verified && (
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="h-3 w-3 text-emerald-600" />
                            <span className="text-xs text-emerald-600 font-medium">Verified</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Followers</span>
                        <span className="font-semibold text-gray-900">{stats.followers.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Posts</span>
                        <span className="font-semibold text-gray-900">{stats.posts}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Engagement</span>
                        <span className="font-semibold text-gray-900">{stats.engagement.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Integration Status */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h4 className="text-xl font-bold text-gray-900">Integration Status</h4>
          <p className="text-gray-600 mt-1">Current state of your social media integration</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <LinkIcon className="h-6 w-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-blue-900">{totalConnected}</p>
              <p className="text-sm text-blue-700 font-medium">Connected Accounts</p>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-purple-900">{platforms.length}</p>
              <p className="text-sm text-purple-700 font-medium">Available Platforms</p>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl">
              <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <RefreshCw className="h-6 w-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-amber-900">{needsSync}</p>
              <p className="text-sm text-amber-700 font-medium">Needs Sync</p>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl">
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-emerald-900">
                {accounts.length > 0 
                  ? new Date(Math.max(...accounts.map(a => new Date(a.lastSyncAt || 0).getTime()))).toLocaleDateString()
                  : 'Never'
                }
              </p>
              <p className="text-sm text-emerald-700 font-medium">Last Sync</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
