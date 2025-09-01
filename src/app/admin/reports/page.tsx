'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { 
  TrendingUp, 
  Users, 
  Briefcase, 
  DollarSign, 
  Shield,
  Download,
  Calendar,
  Filter,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import { Card, Button } from '@/components/ui';
import toast from 'react-hot-toast';

const AdminReportsPage: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState('30d');
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [financialData, setFinancialData] = useState<any>(null);

  useEffect(() => {
    if (user?.role === 'admin') {
      loadDashboardData();
      loadFinancialData();
    }
  }, [user, dateRange]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const response = await api.admin.getAdminDashboard();
      if (response.success) {
        setDashboardData(response.data);
      }
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const loadFinancialData = async () => {
    try {
      const endDate = new Date().toISOString();
      const startDate = new Date(Date.now() - getDateRangeInMs(dateRange)).toISOString();
      
      const response = await api.admin.getFinancialReports(startDate, endDate);
      if (response.success) {
        setFinancialData(response.data);
      }
    } catch (error) {
      toast.error('Failed to load financial data');
    }
  };

  const getDateRangeInMs = (range: string) => {
    switch (range) {
      case '7d': return 7 * 24 * 60 * 60 * 1000;
      case '30d': return 30 * 24 * 60 * 60 * 1000;
      case '90d': return 90 * 24 * 60 * 60 * 1000;
      default: return 30 * 24 * 60 * 60 * 1000;
    }
  };

  const generateReport = async (type: string) => {
    try {
      // In a real app, this would call the analytics API to generate reports
      toast.success(`${type} report generated successfully`);
    } catch (error) {
      toast.error(`Failed to generate ${type} report`);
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Reports</h1>
            <p className="text-gray-600 mt-2">
              Platform analytics and financial reports
            </p>
          </div>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900">12,847</p>
                    <p className="text-sm text-green-600">+8% from last month</p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Briefcase className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
                    <p className="text-2xl font-bold text-gray-900">342</p>
                    <p className="text-sm text-green-600">+12% from last month</p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <DollarSign className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Platform Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">₹2.4M</p>
                    <p className="text-sm text-green-600">+15% from last month</p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center">
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-orange-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Success Rate</p>
                    <p className="text-2xl font-bold text-gray-900">87%</p>
                    <p className="text-sm text-green-600">+3% from last month</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
                <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">User growth chart will be implemented here</p>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Breakdown</h3>
                <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Revenue breakdown chart will be implemented here</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Report Generation */}
            <Card className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Reports</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  onClick={() => generateReport('User Analytics')}
                  icon={Users}
                  className="h-16 flex-col"
                >
                  <span className="text-sm">User Analytics</span>
                  <span className="text-xs text-gray-500">User growth, engagement, demographics</span>
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => generateReport('Financial Report')}
                  icon={DollarSign}
                  className="h-16 flex-col"
                >
                  <span className="text-sm">Financial Report</span>
                  <span className="text-xs text-gray-500">Revenue, transactions, payouts</span>
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => generateReport('Campaign Performance')}
                  icon={Briefcase}
                  className="h-16 flex-col"
                >
                  <span className="text-sm">Campaign Performance</span>
                  <span className="text-xs text-gray-500">Success rates, ROI, trends</span>
                </Button>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Platform Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">New user registration</p>
                      <p className="text-sm text-gray-600">John Doe joined as an influencer</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">2 hours ago</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Briefcase className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Campaign completed</p>
                      <p className="text-sm text-gray-600">Summer Fashion Collection campaign finished</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">4 hours ago</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <DollarSign className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Large transaction</p>
                      <p className="text-sm text-gray-600">₹50,000 payment processed</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">6 hours ago</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Activity className="h-4 w-4 text-yellow-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">System alert</p>
                      <p className="text-sm text-gray-600">High server load detected</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">8 hours ago</span>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminReportsPage;
