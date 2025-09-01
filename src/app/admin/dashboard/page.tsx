'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  BarChart3, 
  Shield,
  Activity,
  Calendar,
  Target,
  Eye,
  UserCheck,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface DashboardStats {
  totalUsers: number;
  totalCampaigns: number;
  totalRevenue: number;
  activeInfluencers: number;
  pendingVerifications: number;
  monthlyGrowth: number;
}

interface RecentActivity {
  id: string;
  type: 'user_registration' | 'campaign_created' | 'payment_received' | 'user_verified';
  description: string;
  timestamp: string;
  userId?: string;
  userName?: string;
}

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [quickActions, setQuickActions] = useState([
    { id: 'verify_users', label: 'Verify Users', icon: UserCheck, count: 0, color: 'blue' },
    { id: 'review_campaigns', label: 'Review Campaigns', icon: Eye, count: 0, color: 'green' },
    { id: 'handle_disputes', label: 'Handle Disputes', icon: AlertTriangle, count: 0, color: 'red' },
    { id: 'financial_reports', label: 'Financial Reports', icon: BarChart3, count: 0, color: 'purple' }
  ]);

  useEffect(() => {
    if (user && user.role === 'admin') {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Load admin dashboard data
      const response = await api.admin.getAdminDashboard();
      if (response.success && response.data) {
        const data = response.data as any;
        setStats({
          totalUsers: data.totalUsers || 0,
          totalCampaigns: data.totalCampaigns || 0,
          totalRevenue: data.totalRevenue || 0,
          activeInfluencers: data.activeInfluencers || 0,
          pendingVerifications: data.pendingVerifications || 0,
          monthlyGrowth: data.monthlyGrowth || 0
        });

        // Update quick action counts
        setQuickActions(prev => prev.map(action => ({
          ...action,
          count: data[action.id] || 0
        })));

        // Load recent activity
        if (data.recentActivity) {
          setRecentActivity(data.recentActivity);
        }
      }
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = async (actionId: string) => {
    switch (actionId) {
      case 'verify_users':
        window.location.href = '/admin/users';
        break;
      case 'review_campaigns':
        window.location.href = '/admin/campaigns';
        break;
      case 'handle_disputes':
        window.location.href = '/admin/disputes';
        break;
      case 'financial_reports':
        window.location.href = '/admin/reports';
        break;
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-teal-50/20 to-orange-50/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold gradient-text mb-6">Admin Dashboard</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Welcome back, {user.name}. Here's what's happening on the platform.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <Card variant="elevated" className="p-6">
            <div className="flex items-center">
              <div className="p-4 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl shadow-sm">
                <Users className="h-7 w-7 text-teal-700" />
              </div>
              <div className="ml-5">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats?.totalUsers?.toLocaleString() || '0'}
                </p>
                <p className="text-sm text-green-600 font-medium">+{stats?.monthlyGrowth || 0}% this month</p>
              </div>
            </div>
          </Card>

          <Card variant="elevated" className="p-6">
            <div className="flex items-center">
              <div className="p-4 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl shadow-sm">
                <Target className="h-7 w-7 text-green-700" />
              </div>
              <div className="ml-5">
                <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats?.totalCampaigns?.toLocaleString() || '0'}
                </p>
                <p className="text-sm text-green-600 font-medium">Currently running</p>
              </div>
            </div>
          </Card>

          <Card variant="elevated" className="p-6">
            <div className="flex items-center">
              <div className="p-4 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl shadow-sm">
                <DollarSign className="h-7 w-7 text-orange-700" />
              </div>
              <div className="ml-5">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹{stats?.totalRevenue?.toLocaleString() || '0'}
                </p>
                <p className="text-sm text-green-600 font-medium">Platform earnings</p>
              </div>
            </div>
          </Card>

          <Card variant="elevated" className="p-6">
            <div className="flex items-center">
              <div className="p-4 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl shadow-sm">
                <Activity className="h-7 w-7 text-purple-700" />
              </div>
              <div className="ml-5">
                <p className="text-sm font-medium text-gray-600">Active Influencers</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats?.activeInfluencers?.toLocaleString() || '0'}
                </p>
                <p className="text-sm text-blue-600 font-medium">Verified creators</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickActions.map((action) => (
            <Card key={action.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <div 
                className="p-6 text-center"
                onClick={() => handleQuickAction(action.id)}
              >
                <div className={`p-3 bg-${action.color}-100 rounded-lg inline-block mb-4`}>
                  <action.icon className={`h-6 w-6 text-${action.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.label}</h3>
                <p className="text-3xl font-bold text-gray-900">{action.count}</p>
                <p className="text-sm text-gray-500 mt-2">Click to manage</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card className="mb-8">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.description}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                    {activity.userName && (
                      <span className="text-sm text-blue-600 font-medium">
                        {activity.userName}
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No recent activity</p>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* System Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">System Status</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">API Services</span>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-green-600">Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Database</span>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-green-600">Healthy</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Payment Gateway</span>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-green-600">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Pending Actions</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">User Verifications</span>
                  <span className="text-sm font-medium text-blue-600">
                    {stats?.pendingVerifications || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Campaign Reviews</span>
                  <span className="text-sm font-medium text-orange-600">5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Dispute Cases</span>
                  <span className="text-sm font-medium text-red-600">2</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
