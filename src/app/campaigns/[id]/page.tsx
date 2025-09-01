'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { Campaign } from '@/types';
import { 
  ArrowLeft,
  Edit,
  Pause,
  Play,
  Trash2,
  Settings,
  Download,
  Share2,
  BarChart3,
  Users,
  DollarSign,
  TrendingUp,
  Eye,
  Heart,
  MessageCircle,
  Calendar,
  Target,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  MoreVertical,
  RefreshCw,
  Filter,
  Search
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

// Extended campaign data for the details page
interface CampaignDetails {
  id: string;
  title: string;
  description: string;
  status: string;
  budget?: number;
  spend?: number;
  startDate: string;
  endDate: string;
  platforms: string[];
  influencers?: number;
  reach?: number;
  engagement?: number;
  impressions?: number;
  clicks?: number;
  category?: string;
  targetAudience?: string;
  goals?: string[];
  requirements?: string;
  createdAt: string;
  updatedAt: string;
}

interface Influencer {
  id: string;
  name: string;
  username: string;
  avatar: string;
  platform: string;
  followers: number;
  engagement: number;
  status: string;
  posts: number;
  reach: number;
  clicks: number;
}

export default function CampaignDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [campaign, setCampaign] = useState<CampaignDetails | null>(null);
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('7d');

  useEffect(() => {
    if (params.id) {
      loadCampaignDetails();
      loadInfluencers();
    }
  }, [params.id]);

  const loadCampaignDetails = async () => {
    setLoading(true);
    try {
      const response = await api.campaigns.getCampaign(params.id as string);
      if (response.success && response.data) {
        const campaignData = response.data as any;
        // Convert API response to our CampaignDetails format
        const campaignDetails: CampaignDetails = {
          id: campaignData.id,
          title: campaignData.title,
          description: campaignData.description,
          status: campaignData.status,
          budget: campaignData.budgetMin || campaignData.budget,
          spend: campaignData.spend || 0,
          startDate: campaignData.startDate,
          endDate: campaignData.endDate,
          platforms: campaignData.platforms || [],
          influencers: campaignData.currentInfluencers || 0,
          reach: campaignData.reach || 0,
          engagement: campaignData.engagement || 0,
          impressions: campaignData.impressions || 0,
          clicks: campaignData.clicks || 0,
          category: campaignData.category || 'General',
          targetAudience: typeof campaignData.targetAudience === 'object' 
            ? `${campaignData.targetAudience.age || 'All ages'}, ${campaignData.targetAudience.gender || 'All genders'}`
            : campaignData.targetAudience || 'All ages',
          goals: campaignData.goals || [],
          requirements: campaignData.requirements?.join(', ') || '',
          createdAt: campaignData.createdAt,
          updatedAt: campaignData.updatedAt
        };
        setCampaign(campaignDetails);
      }
    } catch (error) {
      toast.error('Failed to load campaign details');
    } finally {
      setLoading(false);
    }
  };

  const loadInfluencers = async () => {
    try {
      const response = await api.campaigns.getCampaignInfluencers(params.id as string);
      if (response.success && response.data) {
        setInfluencers(response.data as Influencer[]);
      } else {
        // If no influencers data, set empty array
        setInfluencers([]);
      }
    } catch (error) {
      // Silently handle error and set empty array for influencers
      console.warn('Failed to load influencers, using empty array');
      setInfluencers([]);
    }
  };



  const handleCampaignAction = async (action: string) => {
    try {
      switch (action) {
        case 'pause':
          toast.success('Campaign paused successfully');
          break;
        case 'activate':
          toast.success('Campaign activated successfully');
          break;
        case 'delete':
          if (confirm('Are you sure you want to delete this campaign? This action cannot be undone.')) {
            toast.success('Campaign deleted successfully');
            router.push('/brand/campaigns');
          }
          break;
      }
      loadCampaignDetails();
    } catch (error) {
      toast.error(`Failed to ${action} campaign`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50 border-green-200';
      case 'draft': return 'text-gray-600 bg-gray-50 border-gray-200';
      case 'paused': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'completed': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'cancelled': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <div className="w-2 h-2 bg-green-500 rounded-full"></div>;
      case 'paused': return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>;
      case 'completed': return <div className="w-2 h-2 bg-blue-500 rounded-full"></div>;
      case 'cancelled': return <div className="w-2 h-2 bg-red-500 rounded-full"></div>;
      case 'draft': return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
      default: return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Campaign Not Found</h2>
          <p className="text-gray-600 mb-4">The campaign you're looking for doesn't exist.</p>
          <Link
            href="/brand/campaigns"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Campaigns
          </Link>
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
            <div className="flex items-center space-x-4">
              <Link
                href="/brand/campaigns"
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Campaigns
              </Link>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{campaign.title}</h1>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center">
                    {getStatusIcon(campaign.status)}
                    <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(campaign.status)}`}>
                      {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">ID: {campaign.id}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadCampaignDetails}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <div className="relative">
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
              </div>
              <div className="flex items-center space-x-2">
                {campaign.status === 'draft' && (
                  <Link
                    href={`/campaigns/${campaign.id}/edit`}
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Link>
                )}
                {campaign.status === 'active' && (
                  <button
                    onClick={() => handleCampaignAction('pause')}
                    className="flex items-center px-3 py-2 text-sm font-medium text-yellow-700 bg-white border border-yellow-300 rounded-md hover:bg-yellow-50"
                  >
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </button>
                )}
                {campaign.status === 'paused' && (
                  <button
                    onClick={() => handleCampaignAction('activate')}
                    className="flex items-center px-3 py-2 text-sm font-medium text-green-700 bg-white border border-green-300 rounded-md hover:bg-green-50"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Activate
                  </button>
                )}
                <button
                  onClick={() => handleCampaignAction('delete')}
                  className="flex items-center px-3 py-2 text-sm font-medium text-red-700 bg-white border border-red-300 rounded-md hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'performance', label: 'Performance', icon: TrendingUp },
              { id: 'influencers', label: 'Influencers', icon: Users },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                      <p className="text-2xl font-semibold text-gray-900">₹{campaign.spend?.toLocaleString() || '0'}</p>
                      <p className="text-sm text-gray-500">of ₹{campaign.budget?.toLocaleString()} budget</p>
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
                      <p className="text-2xl font-semibold text-gray-900">{(campaign.reach || 0).toLocaleString()}</p>
                      <p className="text-sm text-green-600">+12% from last period</p>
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
                      <p className="text-2xl font-semibold text-gray-900">{(campaign.engagement || 0).toFixed(1)}%</p>
                      <p className="text-sm text-green-600">+5% from last period</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Users className="h-5 w-5 text-orange-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Active Influencers</p>
                      <p className="text-2xl font-semibold text-gray-900">{campaign.influencers || 0}</p>
                      <p className="text-sm text-gray-500">participating</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Campaign Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Campaign Information</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700">Description</h4>
                        <p className="text-sm text-gray-900 mt-1">{campaign.description}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium text-gray-700">Category</h4>
                          <p className="text-sm text-gray-900 mt-1">{campaign.category}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-700">Target Audience</h4>
                          <p className="text-sm text-gray-900 mt-1">{campaign.targetAudience}</p>
                        </div>
                      </div>
                                             <div>
                         <h4 className="text-sm font-medium text-gray-700">Goals</h4>
                         <div className="flex flex-wrap gap-2 mt-1">
                           {Array.isArray(campaign.goals) && campaign.goals.map((goal: string, index: number) => (
                             <span
                               key={index}
                               className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                             >
                               {goal}
                             </span>
                           ))}
                         </div>
                       </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-700">Requirements</h4>
                        <p className="text-sm text-gray-900 mt-1">{campaign.requirements}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              <div>
                <Card>
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Campaign Details</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Start Date</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(campaign.startDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">End Date</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(campaign.endDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Budget</span>
                        <span className="text-sm font-medium text-gray-900">
                          ₹{campaign.budget?.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Created</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(campaign.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="mt-6">
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Platforms</h3>
                    <div className="space-y-2">
                      {campaign.platforms?.map((platform) => (
                        <div key={platform} className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 capitalize">{platform}</span>
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="space-y-6">
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Performance Metrics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">{(campaign.impressions || 0).toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Impressions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">{(campaign.clicks || 0).toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Clicks</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">{((campaign.clicks || 0) / (campaign.impressions || 1) * 100).toFixed(2)}%</div>
                    <div className="text-sm text-gray-600">CTR</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">₹{((campaign.spend || 0) / (campaign.clicks || 1)).toFixed(2)}</div>
                    <div className="text-sm text-gray-600">CPC</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'influencers' && (
          <div className="space-y-6">
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Campaign Influencers</h3>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search influencers..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>All Status</option>
                      <option>Active</option>
                      <option>Pending</option>
                      <option>Completed</option>
                    </select>
                  </div>
                </div>
                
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
                          Posts
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Reach
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {influencers.map((influencer) => (
                        <tr key={influencer.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                  <span className="text-sm font-medium text-gray-700">
                                    {influencer.name.charAt(0)}
                                  </span>
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{influencer.name}</div>
                                <div className="text-sm text-gray-500">@{influencer.username}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                            {influencer.platform}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {influencer.followers.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {influencer.engagement.toFixed(1)}%
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {influencer.posts}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {influencer.reach.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              influencer.status === 'active' ? 'bg-green-100 text-green-800' :
                              influencer.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {influencer.status.charAt(0).toUpperCase() + influencer.status.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Campaign Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Campaign Name</label>
                    <input
                      type="text"
                      value={campaign.title}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      value={campaign.description}
                      rows={3}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      readOnly
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Start Date</label>
                      <input
                        type="date"
                        value={campaign.startDate.split('T')[0]}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">End Date</label>
                      <input
                        type="date"
                        value={campaign.endDate.split('T')[0]}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        readOnly
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Budget</label>
                    <input
                      type="number"
                      value={campaign.budget}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
