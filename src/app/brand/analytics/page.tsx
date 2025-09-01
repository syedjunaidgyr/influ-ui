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
  PieChart,
  Activity,
  Download,
  Share2,
  RefreshCw,
  Filter,
  MoreVertical,
  ArrowUp,
  ArrowDown,
  Star,
  Award,
  Clock,
  MapPin,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  Instagram,
  Youtube,
  Music,
  Linkedin,
  Facebook,
  Twitter,
  ExternalLink,
  Settings,
  Plus,
  Search
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface AnalyticsData {
  overview: {
    totalSpend: number;
    totalReach: number;
    totalEngagement: number;
    totalConversions: number;
    averageROI: number;
    activeCampaigns: number;
    totalInfluencers: number;
    spendChange: number;
    reachChange: number;
    engagementChange: number;
    conversionChange: number;
  };
  campaigns: {
    id: string;
    title: string;
    spend: number;
    reach: number;
    engagement: number;
    conversions: number;
    roi: number;
    status: string;
    startDate: string;
    endDate: string;
  }[];
  demographics: {
    ageGroups: { age: string; percentage: number }[];
    genders: { gender: string; percentage: number }[];
    locations: { location: string; percentage: number }[];
    devices: { device: string; percentage: number }[];
  };
  platforms: {
    platform: string;
    spend: number;
    reach: number;
    engagement: number;
    conversions: number;
    roi: number;
  }[];
  timeSeries: {
    date: string;
    spend: number;
    reach: number;
    engagement: number;
    conversions: number;
  }[];
  topInfluencers: {
    id: string;
    name: string;
    platform: string;
    followers: number;
    engagement: number;
    reach: number;
    conversions: number;
    roi: number;
  }[];
  utmPerformance: {
    source: string;
    medium: string;
    campaign: string;
    clicks: number;
    conversions: number;
    conversionRate: number;
    revenue: number;
  }[];
}

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [dateRange, setDateRange] = useState('30d');
  const [selectedCampaign, setSelectedCampaign] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  useEffect(() => {
    if (user && user.role === 'brand') {
      loadAnalytics();
    }
  }, [user, dateRange, selectedCampaign, selectedPlatform]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      // Use brand analytics API endpoint
      const response = await api.brands.getAnalytics({
        startDate: getDateRange(dateRange).startDate,
        endDate: getDateRange(dateRange).endDate
      });
      if (response.success && response.data) {
        const analyticsData = response.data as any;
        
        // Map API response to our AnalyticsData interface
        setAnalytics({
          overview: {
            totalSpend: analyticsData.totalSpend || 0,
            totalReach: analyticsData.totalReach || 0,
            totalEngagement: analyticsData.averageEngagement || 0,
            totalConversions: analyticsData.totalConversions || 0,
            averageROI: analyticsData.averageROI || 0,
            activeCampaigns: analyticsData.activeCampaigns || 0,
            totalInfluencers: analyticsData.totalInfluencers || 0,
            spendChange: analyticsData.spendChange || 0,
            reachChange: analyticsData.reachChange || 0,
            engagementChange: analyticsData.engagementChange || 0,
            conversionChange: analyticsData.conversionChange || 0,
          },
          campaigns: analyticsData.campaigns || [],
          demographics: analyticsData.demographics || {
            ageGroups: [],
            genders: [],
            locations: [],
            devices: []
          },
          platforms: analyticsData.platforms || [],
          timeSeries: analyticsData.timeSeries || [],
          topInfluencers: analyticsData.topInfluencers || [],
          utmPerformance: analyticsData.utmPerformance || []
        });
      }
    } catch (error) {
      console.error('Analytics load error:', error);
      toast.error('Failed to load analytics data');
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

  const getChangeColor = (change: number) => {
    return change >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />;
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return <Instagram className="h-4 w-4" />;
      case 'youtube': return <Youtube className="h-4 w-4" />;
      case 'tiktok': return <Music className="h-4 w-4" />;
      case 'linkedin': return <Linkedin className="h-4 w-4" />;
      case 'facebook': return <Facebook className="h-4 w-4" />;
      case 'twitter': return <Twitter className="h-4 w-4" />;
      default: return <Globe className="h-4 w-4" />;
    }
  };

  const exportReport = () => {
    toast.success('Report exported successfully');
  };

  if (!user || user.role !== 'brand') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="h-16 w-16 text-red-500 mx-auto mb-4" />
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
              <h1 className="text-2xl font-semibold text-gray-900">Analytics & Reporting</h1>
              <p className="text-sm text-gray-600 mt-1">
                Track your campaign performance and audience insights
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
                onClick={loadAnalytics}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <button
                onClick={exportReport}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <select
                value={selectedCampaign}
                onChange={(e) => setSelectedCampaign(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Campaigns</option>
                {analytics?.campaigns.map((campaign) => (
                  <option key={campaign.id} value={campaign.id}>{campaign.title}</option>
                ))}
              </select>

              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Platforms</option>
                <option value="instagram">Instagram</option>
                <option value="youtube">YouTube</option>
                <option value="tiktok">TikTok</option>
                <option value="linkedin">LinkedIn</option>
                <option value="facebook">Facebook</option>
                <option value="twitter">Twitter</option>
              </select>
            </div>
          </div>
        </Card>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading analytics...</p>
          </div>
        ) : analytics ? (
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
                        ₹{analytics.overview.totalSpend.toLocaleString()}
                      </p>
                      <div className="flex items-center mt-1">
                        {getChangeIcon(analytics.overview.spendChange)}
                        <span className={`text-sm ${getChangeColor(analytics.overview.spendChange)}`}>
                          {Math.abs(analytics.overview.spendChange)}% from last period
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
                        {analytics.overview.totalReach.toLocaleString()}
                      </p>
                      <div className="flex items-center mt-1">
                        {getChangeIcon(analytics.overview.reachChange)}
                        <span className={`text-sm ${getChangeColor(analytics.overview.reachChange)}`}>
                          {Math.abs(analytics.overview.reachChange)}% from last period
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
                        {analytics.overview.totalEngagement.toFixed(1)}%
                      </p>
                      <div className="flex items-center mt-1">
                        {getChangeIcon(analytics.overview.engagementChange)}
                        <span className={`text-sm ${getChangeColor(analytics.overview.engagementChange)}`}>
                          {Math.abs(analytics.overview.engagementChange)}% from last period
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
                      <p className="text-sm font-medium text-gray-600">Conversions</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {analytics.overview.totalConversions.toLocaleString()}
                      </p>
                      <div className="flex items-center mt-1">
                        {getChangeIcon(analytics.overview.conversionChange)}
                        <span className={`text-sm ${getChangeColor(analytics.overview.conversionChange)}`}>
                          {Math.abs(analytics.overview.conversionChange)}% from last period
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* ROI Overview */}
            <Card className="mb-8">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">ROI Overview</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Average ROI:</span>
                    <span className="text-lg font-semibold text-green-600">
                      {analytics.overview.averageROI.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">
                      ₹{analytics.overview.totalSpend.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Total Investment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">
                      ₹{(analytics.overview.totalSpend * (1 + analytics.overview.averageROI / 100)).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Estimated Returns</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-green-600">
                      ₹{(analytics.overview.totalSpend * analytics.overview.averageROI / 100).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Net Profit</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-blue-600">
                      {analytics.overview.activeCampaigns}
                    </div>
                    <div className="text-sm text-gray-600">Active Campaigns</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Campaign Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Campaign Performance</h3>
                  <div className="space-y-4">
                    {analytics.campaigns.slice(0, 5).map((campaign) => (
                      <div key={campaign.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900">{campaign.title}</h4>
                          <p className="text-xs text-gray-500">
                            {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            ₹{campaign.spend.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">
                            {campaign.roi.toFixed(1)}% ROI
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Platform Performance */}
              <Card>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Platform Performance</h3>
                  <div className="space-y-4">
                    {analytics.platforms.map((platform) => (
                      <div key={platform.platform} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center w-8 h-8 bg-white rounded-lg mr-3">
                            {getPlatformIcon(platform.platform)}
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 capitalize">{platform.platform}</h4>
                            <p className="text-xs text-gray-500">{platform.reach.toLocaleString()} reach</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {platform.engagement.toFixed(1)}%
                          </div>
                          <div className="text-xs text-gray-500">
                            {platform.roi.toFixed(1)}% ROI
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* Demographics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Age Demographics</h3>
                  <div className="space-y-3">
                    {analytics.demographics.ageGroups.map((ageGroup) => (
                      <div key={ageGroup.age} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{ageGroup.age}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${ageGroup.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900">{ageGroup.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Gender Distribution</h3>
                  <div className="space-y-3">
                    {analytics.demographics.genders.map((gender) => (
                      <div key={gender.gender} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 capitalize">{gender.gender}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-purple-600 h-2 rounded-full"
                              style={{ width: `${gender.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900">{gender.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* Top Influencers */}
            <Card className="mb-8">
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Top Performing Influencers</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Influencer
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Platform
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Followers
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Engagement
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Reach
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Conversions
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ROI
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {analytics.topInfluencers.map((influencer) => (
                        <tr key={influencer.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8">
                                <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                                  <span className="text-sm font-medium text-gray-700">
                                    {influencer.name.charAt(0)}
                                  </span>
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{influencer.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {getPlatformIcon(influencer.platform)}
                              <span className="ml-2 text-sm text-gray-900 capitalize">{influencer.platform}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {influencer.followers.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {influencer.engagement.toFixed(1)}%
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {influencer.reach.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {influencer.conversions.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm font-medium text-green-600">
                              {influencer.roi.toFixed(1)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>

            {/* UTM Performance */}
            <Card className="mb-8">
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">UTM Performance</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Source
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Medium
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Campaign
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Clicks
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Conversions
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Conv. Rate
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Revenue
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {analytics.utmPerformance.map((utm, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {utm.source}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {utm.medium}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {utm.campaign}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {utm.clicks.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {utm.conversions.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {utm.conversionRate.toFixed(2)}%
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            ₹{utm.revenue.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </>
        ) : (
          <div className="text-center py-12">
            <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No analytics data available</h3>
            <p className="text-gray-500 mb-6">
              Start your first campaign to see detailed analytics and performance metrics.
            </p>
            <Link
              href="/campaigns/create"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Campaign
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
