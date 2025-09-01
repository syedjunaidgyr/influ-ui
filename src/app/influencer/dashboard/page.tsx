'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card, SocialMediaIntegration } from '@/components/ui';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Target, 
  BarChart3, 
  Calendar,
  Eye,
  MessageSquare,
  Plus,
  Star,
  Award,
  Heart,
  Share2,
  Zap,
  Link as LinkIcon,
  CheckCircle,
  Package,
  ArrowUpRight,
  Clock,
  Activity,
  Briefcase,
  Wallet,
  Bell,
  Search,
  Filter
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface InfluencerStats {
  totalEarnings: number;
  totalOrders: number;
  activeOrders: number;
  totalFollowers: number;
  averageEngagement: number;
  pendingProposals: number;
  monthlyGrowth: number;
  completedOrders: number;
  pendingOrders: number;
  cancelledOrders: number;
  pendingEarnings: number;
  availableBalance: number;
  completionRate: number;
  averageOrderValue: number | null;
  responseTime: number;
  rating: number;
  totalReviews: number;
  platforms: number;
  growth: number;
}

interface CampaignOpportunity {
  id: string;
  title: string;
  brandName: string;
  budget: number;
  requirements: string[];
  deadline: string;
  platforms: string[];
  category: string;
}

interface RecentOrder {
  id: string;
  campaignTitle: string;
  brandName: string;
  amount: number;
  status: string;
  dueDate: string;
}

export default function InfluencerDashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<InfluencerStats | null>(null);
  const [campaignOpportunities, setCampaignOpportunities] = useState<CampaignOpportunity[]>([]);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);

  useEffect(() => {
    if (user && user.role === 'influencer') {
      loadInfluencerData();
    }
  }, [user]);

  const loadInfluencerData = async () => {
    setLoading(true);
    try {
      // Load influencer dashboard data using the new API
      const response = await api.influencers.getDashboardOverview();
      if (response.success && response.data) {
        const data = response.data as any;
        
        // Map the API response to our stats interface
        setStats({
          totalEarnings: data.overview?.totalEarnings || 0,
          totalOrders: data.overview?.totalOrders || 0,
          activeOrders: data.overview?.activeOrders || 0,
          totalFollowers: data.analytics?.totalFollowers || 0,
          averageEngagement: parseFloat(data.analytics?.engagement || '0'),
          pendingProposals: data.proposals?.pending || 0,
          monthlyGrowth: data.analytics?.growth || 0,
          completedOrders: data.overview?.completedOrders || 0,
          pendingOrders: data.overview?.pendingOrders || 0,
          cancelledOrders: data.overview?.cancelledOrders || 0,
          pendingEarnings: data.overview?.pendingEarnings || 0,
          availableBalance: data.overview?.availableBalance || 0,
          completionRate: data.performance?.completionRate || 0,
          averageOrderValue: data.performance?.averageOrderValue ? parseFloat(data.performance.averageOrderValue) : null,
          responseTime: data.performance?.responseTime || 0,
          rating: parseFloat(data.performance?.rating || '0'),
          totalReviews: data.performance?.totalReviews || 0,
          platforms: data.analytics?.platforms || 0,
          growth: data.analytics?.growth || 0
        });

        // Set recent orders from API response
        if (data.recentOrders) {
          setRecentOrders(data.recentOrders.map((order: any) => ({
            id: order.id.toString(),
            campaignTitle: order.title,
            brandName: order.brandName,
            amount: parseFloat(order.amount),
            status: order.status,
            dueDate: order.createdAt
          })));
        }
      }

      // Load campaign opportunities (mock data for now)
      setCampaignOpportunities([
        {
          id: '1',
          title: 'Summer Fashion Collection Launch',
          brandName: 'Fashion Brand Co.',
          budget: 25000,
          requirements: ['Instagram Posts', 'Stories', 'Video Content'],
          deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          platforms: ['instagram', 'youtube'],
          category: 'Fashion & Beauty'
        },
        {
          id: '2',
          title: 'Tech Product Review',
          brandName: 'Tech Innovations',
          budget: 35000,
          requirements: ['YouTube Video', 'Instagram Stories', 'Twitter Thread'],
          deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
          platforms: ['youtube', 'instagram', 'twitter'],
          category: 'Technology'
        }
      ]);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'completed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (!user || user.role !== 'influencer') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Star className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
              <p className="text-gray-600 mt-1">Here's what's happening with your influencer business today.</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </button>
              <button className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                <Plus className="h-4 w-4 mr-2" />
                New Campaign
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="relative overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Earnings</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    ₹{stats?.totalEarnings?.toLocaleString() || '0'}
                  </p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-emerald-500 mr-1" />
                    <span className="text-sm text-emerald-600">+{stats?.monthlyGrowth || 0}% this month</span>
                  </div>
                </div>
                <div className="p-3 bg-emerald-100 rounded-xl">
                  <DollarSign className="h-8 w-8 text-emerald-600" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-transparent opacity-50"></div>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Orders</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stats?.activeOrders?.toLocaleString() || '0'}
                  </p>
                  <div className="flex items-center mt-2">
                    <Activity className="h-4 w-4 text-blue-500 mr-1" />
                    <span className="text-sm text-blue-600">Currently working</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Briefcase className="h-8 w-8 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-transparent opacity-50"></div>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Followers</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stats?.totalFollowers?.toLocaleString() || '0'}
                  </p>
                  <div className="flex items-center mt-2">
                    <Users className="h-4 w-4 text-purple-500 mr-1" />
                    <span className="text-sm text-purple-600">Growing audience</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-100 rounded-xl">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-transparent opacity-50"></div>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Engagement Rate</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stats?.averageEngagement || 0}%
                  </p>
                  <div className="flex items-center mt-2">
                    <Heart className="h-4 w-4 text-rose-500 mr-1" />
                    <span className="text-sm text-rose-600">High interaction</span>
                  </div>
                </div>
                <div className="p-3 bg-rose-100 rounded-xl">
                  <Heart className="h-8 w-8 text-rose-600" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-50 to-transparent opacity-50"></div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Campaign Opportunities */}
          <div className="lg:col-span-2">
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">Campaign Opportunities</h2>
                    <p className="text-sm text-gray-600 mt-1">Discover new campaigns that match your profile</p>
                  </div>
                  <Link href="/discover" className="inline-flex items-center text-sm font-medium text-purple-600 hover:text-purple-700">
                    View All
                    <ArrowUpRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
                
                <div className="space-y-4">
                  {campaignOpportunities.length > 0 ? (
                    campaignOpportunities.map((campaign) => (
                      <div key={campaign.id} className="p-4 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-lg">{campaign.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{campaign.brandName}</p>
                          </div>
                          <div className="text-right">
                            <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
                              ₹{campaign.budget.toLocaleString()}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-3">
                          {campaign.requirements.map((req, index) => (
                            <span key={index} className="px-2 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-md border border-purple-200">
                              {req}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>Due: {new Date(campaign.deadline).toLocaleDateString()}</span>
                          </div>
                          <span className="capitalize bg-gray-100 px-2 py-1 rounded-md">{campaign.category}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Target className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No opportunities available</h3>
                      <p className="text-gray-600 mb-4">Check back later for new campaigns</p>
                      <Link href="/discover" className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                        <Search className="h-4 w-4 mr-2" />
                        Browse Campaigns
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions & Stats */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Link href="/profile" className="flex items-center p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all">
                    <div className="p-2 bg-purple-600 rounded-lg mr-3">
                      <Plus className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Update Profile</h3>
                      <p className="text-sm text-gray-600">Keep your profile fresh</p>
                    </div>
                  </Link>
                  
                  <Link href="/discover" className="flex items-center p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all">
                    <div className="p-2 bg-blue-600 rounded-lg mr-3">
                      <Search className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Find Campaigns</h3>
                      <p className="text-sm text-gray-600">Discover new opportunities</p>
                    </div>
                  </Link>
                  
                  <Link href="/analytics" className="flex items-center p-3 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg hover:from-emerald-100 hover:to-emerald-200 transition-all">
                    <div className="p-2 bg-emerald-600 rounded-lg mr-3">
                      <BarChart3 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">View Analytics</h3>
                      <p className="text-sm text-gray-600">Track your performance</p>
                    </div>
                  </Link>
                  
                  <Link href="/orders" className="flex items-center p-3 bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg hover:from-amber-100 hover:to-amber-200 transition-all">
                    <div className="p-2 bg-amber-600 rounded-lg mr-3">
                      <Briefcase className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Manage Orders</h3>
                      <p className="text-sm text-gray-600">Track your projects</p>
                    </div>
                  </Link>
                </div>
              </div>
            </Card>


          </div>
        </div>

        {/* Recent Orders & Wallet */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recent Orders */}
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
                  <p className="text-sm text-gray-600 mt-1">Your latest campaign activities</p>
                </div>
                <Link href="/orders" className="inline-flex items-center text-sm font-medium text-purple-600 hover:text-purple-700">
                  View All
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              
              <div className="space-y-4">
                {recentOrders.length > 0 ? (
                  recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{order.campaignTitle}</h3>
                        <p className="text-sm text-gray-600 mt-1">{order.brandName}</p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                        <p className="text-lg font-semibold text-gray-900 mt-1">₹{order.amount?.toLocaleString()}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <TrendingUp className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
                    <p className="text-gray-600">Start by applying to campaigns</p>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Wallet Overview */}
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Wallet Overview</h2>
                  <p className="text-sm text-gray-600 mt-1">Your earnings and balance</p>
                </div>
                <Link href="/wallet" className="inline-flex items-center text-sm font-medium text-purple-600 hover:text-purple-700">
                  View Details
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-emerald-700">Available Balance</p>
                      <p className="text-2xl font-bold text-emerald-900 mt-1">
                        ₹{stats?.availableBalance?.toLocaleString() || '0'}
                      </p>
                    </div>
                    <div className="p-3 bg-emerald-600 rounded-xl">
                      <Wallet className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <p className="text-sm text-emerald-600 mt-2">Ready to withdraw</p>
                </div>
                
                <div className="p-4 bg-gradient-to-r from-amber-50 to-amber-100 rounded-xl border border-amber-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-amber-700">Pending Earnings</p>
                      <p className="text-2xl font-bold text-amber-900 mt-1">
                        ₹{stats?.pendingEarnings?.toLocaleString() || '0'}
                      </p>
                    </div>
                    <div className="p-3 bg-amber-600 rounded-xl">
                      <Clock className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <p className="text-sm text-amber-600 mt-2">Processing payments</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <p className="text-sm font-medium text-gray-600">Completed</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.completedOrders || 0}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <p className="text-sm font-medium text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.pendingOrders || 0}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Social Media Integration */}
        <Card className="mb-8">
          <div className="p-6">
 
            <SocialMediaIntegration />
          </div>
        </Card>

        {/* Pending Actions */}
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Pending Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-50 to-amber-100 rounded-xl border border-amber-200">
                <div className="flex items-center">
                  <div className="p-2 bg-amber-600 rounded-lg mr-3">
                    <MessageSquare className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Pending Proposals</h3>
                    <p className="text-sm text-gray-600">Awaiting response</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-amber-600">{stats?.pendingProposals || 0}</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-600 rounded-lg mr-3">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Active Orders</h3>
                    <p className="text-sm text-gray-600">Currently working</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{stats?.activeOrders || 0}</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200">
                <div className="flex items-center">
                  <div className="p-2 bg-emerald-600 rounded-lg mr-3">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Completed</h3>
                    <p className="text-sm text-gray-600">Successfully delivered</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-emerald-600">{stats?.completedOrders || 0}</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-600 rounded-lg mr-3">
                    <Package className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Active Packages</h3>
                    <p className="text-sm text-gray-600">Available for brands</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-purple-600">3</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
