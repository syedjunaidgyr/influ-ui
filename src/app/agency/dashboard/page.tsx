'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { 
  Building2,
  Users,
  Target,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  Search,
  Filter,
  MoreVertical,
  RefreshCw,
  Download,
  Settings,
  Eye,
  Edit,
  Trash2,
  Crown,
  Shield,
  Star,
  BarChart3,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  ArrowRight,
  UserPlus,
  Briefcase,
  Award,
  Zap
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface AgencyDashboard {
  overview: {
    totalBrands: number;
    activeCampaigns: number;
    totalRevenue: number;
    totalInfluencers: number;
    monthlyGrowth: number;
    revenueGrowth: number;
    campaignGrowth: number;
    brandGrowth: number;
  };
  brands: {
    id: string;
    name: string;
    email: string;
    industry: string;
    status: 'active' | 'inactive' | 'pending';
    totalSpent: number;
    activeCampaigns: number;
    lastActivity: string;
    joinedAt: string;
    role: string;
  }[];
  teamMembers: {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'manager' | 'coordinator' | 'analyst';
    permissions: string[];
    assignedBrands: string[];
    lastLogin: string;
    status: 'active' | 'inactive';
  }[];
  recentActivity: {
    id: string;
    type: 'brand_added' | 'campaign_created' | 'order_completed' | 'payment_received';
    description: string;
    user: string;
    timestamp: string;
    metadata?: any;
  }[];
}

interface Brand {
  id: string;
  name: string;
  email: string;
  companyName: string;
  industry: string;
  website: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending';
  totalSpent: number;
  activeCampaigns: number;
  totalCampaigns: number;
  lastActivity: string;
  joinedAt: string;
  assignedManager: string;
}

export default function AgencyDashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<AgencyDashboard | null>(null);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [showAddBrandModal, setShowAddBrandModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    if (user && (user.role === 'agency' || user.role === 'admin')) {
      loadAgencyDashboard();
      loadAgencyBrands();
    }
  }, [user]);

  const loadAgencyDashboard = async () => {
    setLoading(true);
    try {
      const response = await api.agency.getDashboard();
      if (response.success && response.data) {
        setDashboardData(response.data as AgencyDashboard);
      }
    } catch (error) {
      toast.error('Failed to load agency dashboard');
    } finally {
      setLoading(false);
    }
  };

  const loadAgencyBrands = async () => {
    try {
      const response = await api.agency.getBrands();
      if (response.success && response.data) {
        setBrands(response.data as Brand[]);
      }
    } catch (error) {
      toast.error('Failed to load brands');
    }
  };

  const handleAddBrand = async (brandId: string, role: string) => {
    try {
      const response = await api.agency.addBrand({
        brandId: parseInt(brandId),
        role
      });
      if (response.success) {
        toast.success('Brand added to agency successfully');
        loadAgencyBrands();
        setShowAddBrandModal(false);
      }
    } catch (error) {
      toast.error('Failed to add brand');
    }
  };

  const handleRemoveBrand = async (brandId: string) => {
    try {
      const response = await api.agency.removeBrand(brandId);
      if (response.success) {
        toast.success('Brand removed from agency');
        loadAgencyBrands();
      }
    } catch (error) {
      toast.error('Failed to remove brand');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50 border-green-200';
      case 'inactive': return 'text-gray-600 bg-gray-50 border-gray-200';
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'inactive': return <XCircle className="h-4 w-4 text-gray-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      default: return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'text-purple-600 bg-purple-50';
      case 'manager': return 'text-blue-600 bg-blue-50';
      case 'coordinator': return 'text-green-600 bg-green-50';
      case 'analyst': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const filteredBrands = brands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         brand.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         brand.industry.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || brand.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (!user || !['agency', 'admin'].includes(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Building2 className="h-16 w-16 text-red-500 mx-auto mb-4" />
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
              <h1 className="text-2xl font-semibold text-gray-900">Agency Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">
                Manage multiple brands and oversee campaign performance
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadAgencyDashboard}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <button
                onClick={() => setShowAddBrandModal(true)}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Brand
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading agency dashboard...</p>
          </div>
        ) : dashboardData ? (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <div className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Brands</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {dashboardData.overview.totalBrands}
                      </p>
                      <div className="flex items-center mt-1">
                        {dashboardData.overview.brandGrowth >= 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm ${dashboardData.overview.brandGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {Math.abs(dashboardData.overview.brandGrowth)}% from last month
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
                        <DollarSign className="h-5 w-5 text-green-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        ₹{dashboardData.overview.totalRevenue.toLocaleString()}
                      </p>
                      <div className="flex items-center mt-1">
                        {dashboardData.overview.revenueGrowth >= 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm ${dashboardData.overview.revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {Math.abs(dashboardData.overview.revenueGrowth)}% from last month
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
                        <Target className="h-5 w-5 text-purple-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {dashboardData.overview.activeCampaigns}
                      </p>
                      <div className="flex items-center mt-1">
                        {dashboardData.overview.campaignGrowth >= 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm ${dashboardData.overview.campaignGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {Math.abs(dashboardData.overview.campaignGrowth)}% from last month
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
                        <Users className="h-5 w-5 text-orange-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Influencers</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {dashboardData.overview.totalInfluencers}
                      </p>
                      <div className="flex items-center mt-1">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-sm text-green-600">
                          {dashboardData.overview.monthlyGrowth}% growth
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Brand Management */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Managed Brands</h3>
                    <Link
                      href="/agency/brands"
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      View all
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>

                  {/* Search and Filter */}
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search brands..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                      />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    {filteredBrands.slice(0, 5).map((brand) => (
                      <div key={brand.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                              <span className="text-sm font-medium text-blue-700">
                                {brand.name.charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div className="ml-3">
                            <div className="flex items-center">
                              <h4 className="text-sm font-medium text-gray-900">{brand.name}</h4>
                              <div className="ml-2 flex items-center">
                                {getStatusIcon(brand.status)}
                                <span className={`ml-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(brand.status)}`}>
                                  {brand.status}
                                </span>
                              </div>
                            </div>
                            <p className="text-xs text-gray-500">{brand.industry}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">₹{brand.totalSpent.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">{brand.activeCampaigns} campaigns</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Team Overview */}
              <Card>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Team Members</h3>
                    <Link
                      href="/agency/team"
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      View all
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>

                  <div className="space-y-3">
                    {dashboardData.teamMembers.slice(0, 5).map((member) => (
                      <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8">
                            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                              <span className="text-sm font-medium text-gray-700">
                                {member.name.charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div className="ml-3">
                            <div className="flex items-center">
                              <h4 className="text-sm font-medium text-gray-900">{member.name}</h4>
                              <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(member.role)}`}>
                                {member.role}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500">{member.assignedBrands.length} brands assigned</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`w-2 h-2 rounded-full ${member.status === 'active' ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="mb-8">
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {dashboardData.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 mt-1">
                        {activity.type === 'brand_added' && <Building2 className="h-4 w-4 text-blue-500" />}
                        {activity.type === 'campaign_created' && <Target className="h-4 w-4 text-green-500" />}
                        {activity.type === 'order_completed' && <CheckCircle className="h-4 w-4 text-purple-500" />}
                        {activity.type === 'payment_received' && <DollarSign className="h-4 w-4 text-green-500" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{activity.description}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-gray-500">by {activity.user}</p>
                          <p className="text-xs text-gray-500">{formatTime(activity.timestamp)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    onClick={() => setShowAddBrandModal(true)}
                    className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <Plus className="h-6 w-6 text-blue-600 mr-3" />
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">Add Brand</h4>
                      <p className="text-xs text-gray-600">Onboard a new brand client</p>
                    </div>
                  </button>
                  
                  <Link
                    href="/agency/team"
                    className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <UserPlus className="h-6 w-6 text-green-600 mr-3" />
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">Manage Team</h4>
                      <p className="text-xs text-gray-600">Add team members and roles</p>
                    </div>
                  </Link>
                  
                  <Link
                    href="/agency/analytics"
                    className="flex items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    <BarChart3 className="h-6 w-6 text-purple-600 mr-3" />
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">View Analytics</h4>
                      <p className="text-xs text-gray-600">Agency performance reports</p>
                    </div>
                  </Link>
                  
                  <Link
                    href="/agency/billing"
                    className="flex items-center p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                  >
                    <CreditCard className="h-6 w-6 text-orange-600 mr-3" />
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">Billing</h4>
                      <p className="text-xs text-gray-600">Manage billing and invoices</p>
                    </div>
                  </Link>
                </div>
              </div>
            </Card>
          </>
        ) : (
          <div className="text-center py-12">
            <Building2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No agency data available</h3>
            <p className="text-gray-500 mb-6">
              Start by adding brands to your agency to see dashboard metrics.
            </p>
            <button
              onClick={() => setShowAddBrandModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add First Brand
            </button>
          </div>
        )}

        {/* Add Brand Modal */}
        {showAddBrandModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 lg:w-1/3 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add Brand to Agency</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Brand ID</label>
                    <input
                      type="number"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter brand ID"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Role</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option value="manager">Manager</option>
                      <option value="coordinator">Coordinator</option>
                      <option value="analyst">Analyst</option>
                    </select>
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowAddBrandModal(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                    >
                      Add Brand
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  function formatTime(timestamp: string): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = (now.getTime() - date.getTime()) / (1000 * 60);

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${Math.floor(diffInMinutes)}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  }
}
