'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users, 
  Eye,
  Heart,
  Target,
  Calendar,
  BarChart3,
  Plus,
  Search,
  Filter,
  Star,
  Award,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Download,
  Settings
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface DashboardMetrics {
  totalSpend: number;
  totalReach: number;
  totalEngagement: number;
  activeCampaigns: number;
  totalInfluencers: number;
  averageROI: number;
  spendChange: number;
  reachChange: number;
  engagementChange: number;
}

interface Campaign {
  id: string;
  title: string;
  status: string;
  spend: number;
  reach: number;
  engagement: number;
  influencers: number;
  startDate: string;
  endDate: string;
  budget: number;
}

interface RecommendedCreator {
  id: string;
  name: string;
  username: string;
  avatar: string;
  platform: string;
  followers: number;
  engagement: number;
  category: string;
  priceRange: string;
  rating: number;
  verified: boolean;
}

export default function BrandDashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [activeCampaigns, setActiveCampaigns] = useState<Campaign[]>([]);
  const [recommendedCreators, setRecommendedCreators] = useState<RecommendedCreator[]>([]);
  const [dateRange, setDateRange] = useState('30d');

  useEffect(() => {
    if (user && user.role === 'brand') {
      loadDashboardData();
    }
  }, [user, dateRange]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Load brand dashboard overview
      const dashboardResponse = await api.brands.getDashboard();
      if (dashboardResponse.success && dashboardResponse.data) {
        const dashboardData = dashboardResponse.data as any;
        
        // Map dashboard data to metrics interface
        setMetrics({
          totalSpend: dashboardData.totalSpend || 0,
          totalReach: dashboardData.totalReach || 0,
          totalEngagement: dashboardData.averageEngagement || 0,
          activeCampaigns: dashboardData.activeCampaigns || 0,
          totalInfluencers: dashboardData.totalInfluencers || 0,
          averageROI: dashboardData.averageROI || 0,
          spendChange: dashboardData.spendChange || 0,
          reachChange: dashboardData.reachChange || 0,
          engagementChange: dashboardData.engagementChange || 0
        });

        // Set active campaigns if available
        if (dashboardData.recentCampaigns) {
          setActiveCampaigns(dashboardData.recentCampaigns.slice(0, 5));
        }

        // Set recommended creators if available
        if (dashboardData.recommendedCreators) {
          setRecommendedCreators(dashboardData.recommendedCreators.slice(0, 3));
        }
      }

      // Load brand analytics for additional metrics
      const analyticsResponse = await api.brands.getAnalytics({
        startDate: getDateRange(dateRange).startDate,
        endDate: getDateRange(dateRange).endDate
      });
      if (analyticsResponse.success && analyticsResponse.data) {
        const analyticsData = analyticsResponse.data as any;
        
        // Update metrics with analytics data
        setMetrics(prev => ({
          ...prev,
          totalSpend: analyticsData.overview?.totalSpend || prev?.totalSpend || 0,
          totalReach: analyticsData.overview?.totalReach || prev?.totalReach || 0,
          totalEngagement: analyticsData.overview?.totalEngagement || prev?.totalEngagement || 0,
          averageROI: analyticsData.overview?.averageROI || prev?.averageROI || 0,
        }));
      }

      // Load brand campaigns
      const campaignsResponse = await api.brands.getBrandCampaigns({ status: 'active', page: 1, limit: 5 });
      if (campaignsResponse.success && campaignsResponse.data) {
        const responseData = campaignsResponse.data as any;
        const campaignsArray = responseData.campaigns || responseData.data || responseData;
        if (Array.isArray(campaignsArray)) {
          setActiveCampaigns(campaignsArray);
        }
      }

      // Load recommended creators from search
      const searchResponse = await api.brands.searchInfluencers({ 
        limit: 3, 
        sort: 'engagement_rate',
        recommended: true 
      });
      if (searchResponse.success && searchResponse.data) {
        const searchData = searchResponse.data as any;
        const creatorsArray = searchData.influencers || searchData.data || [];
        if (Array.isArray(creatorsArray)) {
          // Map search results to recommended creators format with proper null checks
          const mappedCreators = creatorsArray
            .filter((creator: any) => creator && creator.id) // Filter out null/undefined items
            .map((creator: any) => ({
              id: creator.id || Math.random().toString(),
              name: creator.name || 'Unknown Creator',
              username: creator.username || 'unknown',
              avatar: creator.avatar || '',
              platform: creator.platform || 'instagram',
              followers: creator.followers || 0,
              engagement: creator.engagement || 0,
              category: creator.category || 'General',
              priceRange: creator.priceMin && creator.priceMax 
                ? `₹${creator.priceMin.toLocaleString()} - ₹${creator.priceMax.toLocaleString()}`
                : creator.averagePrice 
                ? `₹${creator.averagePrice.toLocaleString()}`
                : 'Price on request',
              rating: creator.rating || 4.5,
              verified: creator.verified || false
            }));
          setRecommendedCreators(mappedCreators.slice(0, 3));
        }
      }
    } catch (error) {
      console.error('Dashboard load error:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getDateRange = (range: string) => {
    const endDate = new Date().toISOString().split('T')[0];
    const startDate = new Date();
    
    switch (range) {
      case '7d':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(startDate.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(startDate.getDate() - 90);
        break;
      case '1y':
        startDate.setFullYear(startDate.getFullYear() - 1);
        break;
      default:
        startDate.setDate(startDate.getDate() - 30);
    }
    
    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate
    };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50 border-green-200';
      case 'draft': return 'text-gray-600 bg-gray-50 border-gray-200';
      case 'paused': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'completed': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <div className="w-2 h-2 bg-green-500 rounded-full"></div>;
      case 'paused': return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>;
      case 'completed': return <div className="w-2 h-2 bg-blue-500 rounded-full"></div>;
      case 'draft': return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
      default: return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
    }
  };

  if (!user || user.role !== 'brand') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Target className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Brand Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">
                Welcome back, {user.name}. Here's your campaign performance overview.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <button
                onClick={loadDashboardData}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <Link
                href="/campaigns/create"
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Campaign
              </Link>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        ) : (
          <>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
                <div className="p-6">
            <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-blue-600" />
                      </div>
              </div>
              <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Spend</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        ₹{metrics?.totalSpend?.toLocaleString() || '0'}
                      </p>
                      <div className="flex items-center mt-1">
                        {metrics?.spendChange && metrics.spendChange > 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm ${metrics?.spendChange && metrics.spendChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {Math.abs(metrics?.spendChange || 0)}% from last period
                        </span>
                      </div>
                    </div>
              </div>
            </div>
          </Card>

          <Card>
                <div className="p-6">
            <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <Eye className="h-5 w-5 text-green-600" />
                      </div>
              </div>
              <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Reach</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {(metrics?.totalReach || 0).toLocaleString()}
                      </p>
                      <div className="flex items-center mt-1">
                        {metrics?.reachChange && metrics.reachChange > 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm ${metrics?.reachChange && metrics.reachChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {Math.abs(metrics?.reachChange || 0)}% from last period
                        </span>
                      </div>
                    </div>
              </div>
            </div>
          </Card>

          <Card>
                <div className="p-6">
            <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Heart className="h-5 w-5 text-purple-600" />
                      </div>
              </div>
              <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Engagement Rate</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {(metrics?.totalEngagement || 0).toFixed(1)}%
                      </p>
                      <div className="flex items-center mt-1">
                        {metrics?.engagementChange && metrics.engagementChange > 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm ${metrics?.engagementChange && metrics.engagementChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {Math.abs(metrics?.engagementChange || 0)}% from last period
                        </span>
                      </div>
                    </div>
              </div>
            </div>
          </Card>

          <Card>
                <div className="p-6">
            <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Target className="h-5 w-5 text-orange-600" />
                      </div>
              </div>
              <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {metrics?.activeCampaigns || 0}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {metrics?.totalInfluencers || 0} influencers working
                      </p>
                    </div>
              </div>
            </div>
          </Card>
        </div>

            {/* ROI Metric */}
            <Card className="mb-8">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">ROI Overview</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Average ROI:</span>
                    <span className="text-lg font-semibold text-green-600">
                      {(metrics?.averageROI || 0).toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">₹{(metrics?.totalSpend || 0).toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Total Investment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">₹{((metrics?.totalSpend || 0) * (1 + (metrics?.averageROI || 0) / 100)).toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Estimated Returns</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-green-600">₹{((metrics?.totalSpend || 0) * (metrics?.averageROI || 0) / 100).toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Net Profit</div>
                  </div>
                </div>
                </div>
              </Card>

            {/* Active Campaigns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Active Campaigns</h3>
                    <Link
                      href="/brand/campaigns"
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      View all
                      <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              <div className="space-y-4">
                                         {activeCampaigns.length > 0 ? (
                       activeCampaigns
                         .filter((campaign) => campaign && campaign.id) // Filter out null/undefined campaigns
                         .map((campaign) => (
                         <div key={campaign.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                           <div className="flex items-center">
                             <div className="flex items-center mr-3">
                               {getStatusIcon(campaign.status || 'draft')}
                               <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(campaign.status || 'draft')}`}>
                                 {(campaign.status || 'draft').charAt(0).toUpperCase() + (campaign.status || 'draft').slice(1)}
                               </span>
                             </div>
                             <div>
                               <h4 className="text-sm font-medium text-gray-900">{campaign.title || 'Untitled Campaign'}</h4>
                               <p className="text-xs text-gray-500">{campaign.influencers || 0} influencers</p>
                             </div>
                           </div>
                           <div className="text-right">
                             <p className="text-sm font-medium text-gray-900">₹{(campaign.spend || 0).toLocaleString()}</p>
                             <p className="text-xs text-gray-500">{(campaign.engagement || 0).toFixed(1)}% engagement</p>
                           </div>
                         </div>
                       ))
                ) : (
                      <div className="text-center py-8">
                        <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h4 className="text-sm font-medium text-gray-900 mb-2">No active campaigns</h4>
                        <p className="text-sm text-gray-500 mb-4">Start your first campaign to see performance here.</p>
                        <Link
                          href="/campaigns/create"
                          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Create Campaign
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </Card>

              {/* Recommended Creators */}
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Recommended Creators</h3>
                    <Link
                      href="/discover"
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      View all
                      <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              <div className="space-y-4">
                    {recommendedCreators.length > 0 ? (
                      recommendedCreators.slice(0, 3).map((creator) => (
                        <div key={creator.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                               <span className="text-sm font-medium text-gray-700">
                                 {creator.name?.charAt(0) || 'U'}
                               </span>
                              </div>
                            </div>
                            <div className="ml-3">
                              <div className="flex items-center">
                                <h4 className="text-sm font-medium text-gray-900">{creator.name || 'Unknown Creator'}</h4>
                                {creator.verified && (
                                  <CheckCircle className="h-4 w-4 text-blue-500 ml-1" />
                                )}
                              </div>
                              <p className="text-xs text-gray-500">@{creator.username || 'unknown'} • {creator.platform || 'instagram'}</p>
                              <div className="flex items-center mt-1">
                                <Star className="h-3 w-3 text-yellow-400 mr-1" />
                                <span className="text-xs text-gray-600">{creator.rating || 0}</span>
                                <span className="text-xs text-gray-500 ml-2">{(creator.followers || 0).toLocaleString()} followers</span>
                              </div>
                            </div>
                      </div>
                      <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">{creator.priceRange || 'Price on request'}</p>
                            <p className="text-xs text-gray-500">{(creator.engagement || 0).toFixed(1)}% engagement</p>
                      </div>
                    </div>
                  ))
                ) : (
                      <div className="text-center py-8">
                        <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h4 className="text-sm font-medium text-gray-900 mb-2">No recommendations yet</h4>
                        <p className="text-sm text-gray-500 mb-4">Complete your first campaign to get personalized recommendations.</p>
                        <Link
                          href="/discover"
                          className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50"
                        >
                          <Search className="h-4 w-4 mr-2" />
                          Discover Creators
                        </Link>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>

            {/* Quick Actions */}
        <Card>
          <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Link
                    href="/campaigns/create"
                    className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <Plus className="h-6 w-6 text-blue-600 mr-3" />
                  <div>
                      <h4 className="text-sm font-medium text-gray-900">Create Campaign</h4>
                      <p className="text-xs text-gray-600">Launch a new influencer campaign</p>
                  </div>
                  </Link>
                  
                  <Link
                    href="/discover"
                    className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <Search className="h-6 w-6 text-green-600 mr-3" />
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">Find Creators</h4>
                      <p className="text-xs text-gray-600">Discover influencers for your brand</p>
                </div>
                  </Link>
                  
                  <Link
                    href="/analytics"
                    className="flex items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    <BarChart3 className="h-6 w-6 text-purple-600 mr-3" />
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">View Analytics</h4>
                      <p className="text-xs text-gray-600">Detailed performance reports</p>
                </div>
                  </Link>
                  
                  <Link
                    href="/brand/campaigns"
                    className="flex items-center p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                  >
                    <Target className="h-6 w-6 text-orange-600 mr-3" />
                  <div>
                      <h4 className="text-sm font-medium text-gray-900">Manage Campaigns</h4>
                      <p className="text-xs text-gray-600">View and edit your campaigns</p>
                </div>
                  </Link>
            </div>
          </div>
        </Card>
          </>
        )}
      </div>
    </div>
  );
}
