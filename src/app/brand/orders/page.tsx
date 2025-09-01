'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { 
  Plus,
  Search,
  Filter,
  MoreVertical,
  ShoppingCart,
  CreditCard,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Download,
  RefreshCw,
  Calendar,
  DollarSign,
  User,
  Target,
  FileText,
  MessageCircle,
  Star,
  Edit,
  Trash2,
  Play,
  Pause,
  RotateCcw,
  TrendingUp,
  Zap,
  Shield,
  Tag
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface Order {
  id: string;
  campaignId: string;
  campaignTitle: string;
  influencerId: string;
  influencerName: string;
  influencerUsername: string;
  influencerAvatar: string;
  packageId: string;
  packageName: string;
  price: number;
  status: 'draft' | 'pending' | 'active' | 'in_progress' | 'review' | 'revision' | 'completed' | 'cancelled' | 'disputed';
  paymentStatus: 'pending' | 'paid' | 'escrow' | 'released' | 'refunded';
  milestones: {
    id: string;
    title: string;
    amount: number;
    dueDate: string;
    status: 'pending' | 'in_progress' | 'completed' | 'overdue';
    deliverables: string[];
  }[];
  totalMilestones: number;
  completedMilestones: number;
  deliverables: string[];
  timeline: number;
  startDate: string;
  dueDate: string;
  completedDate?: string;
  createdAt: string;
  updatedAt: string;
  escrowAmount: number;
  platformFee: number;
  gstAmount: number;
  finalAmount: number;
  couponCode?: string;
  discount?: number;
  notes?: string;
  revisionCount: number;
  maxRevisions: number;
}

export default function OrdersPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const statusTabs = [
    { id: 'all', label: 'All Orders', count: 0 },
    { id: 'active', label: 'Active', count: 0 },
    { id: 'pending', label: 'Pending', count: 0 },
    { id: 'review', label: 'Review', count: 0 },
    { id: 'completed', label: 'Completed', count: 0 },
    { id: 'cancelled', label: 'Cancelled', count: 0 },
  ];

  useEffect(() => {
    if (user && user.role === 'brand') {
      loadOrders();
    }
  }, [user]);

  useEffect(() => {
    applyFilters();
  }, [orders, searchQuery, statusFilter, paymentFilter, activeTab]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await api.orders.getOrders();
      if (response.success && response.data) {
        const ordersData = response.data as Order[];
        setOrders(ordersData);
        
        // Update tab counts
        statusTabs.forEach(tab => {
          if (tab.id === 'all') {
            tab.count = ordersData.length;
          } else {
            tab.count = ordersData.filter(order => order.status === tab.id).length;
          }
        });
      }
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...orders];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(order =>
        order.campaignTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.influencerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.influencerUsername.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (activeTab !== 'all') {
      filtered = filtered.filter(order => order.status === activeTab);
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    // Apply payment filter
    if (paymentFilter !== 'all') {
      filtered = filtered.filter(order => order.paymentStatus === paymentFilter);
    }

    setFilteredOrders(filtered);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50 border-green-200';
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'in_progress': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'review': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'revision': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'cancelled': return 'text-red-600 bg-red-50 border-red-200';
      case 'disputed': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-50';
      case 'escrow': return 'text-blue-600 bg-blue-50';
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'refunded': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'in_progress': return <Zap className="h-4 w-4 text-blue-500" />;
      case 'review': return <Eye className="h-4 w-4 text-purple-500" />;
      case 'revision': return <RotateCcw className="h-4 w-4 text-orange-500" />;
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'cancelled': return <XCircle className="h-4 w-4 text-red-500" />;
      case 'disputed': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleOrderAction = async (orderId: string, action: string) => {
    try {
      let response;
      switch (action) {
        case 'approve':
          response = await api.orders.approveOrder(orderId);
          toast.success('Order approved successfully');
          break;
        case 'revision':
          response = await api.orders.requestRevision(orderId, {
            reason: 'Revision needed',
            requirements: 'Please make the requested changes'
          });
          toast.success('Revision requested');
          break;
        case 'cancel':
          response = await api.orders.cancelOrder(orderId);
          toast.success('Order cancelled');
          break;
        case 'pay':
          response = await api.orders.payOrder(orderId, {
            paymentMethod: 'card',
            saveMethod: true
          });
          toast.success('Payment processed');
          break;
      }
      loadOrders(); // Reload orders after action
    } catch (error) {
      toast.error('Failed to perform action');
    }
  };

  const createOrder = async (orderData: any) => {
    try {
      const response = await api.orders.createOrder(orderData);
      if (response.success) {
        toast.success('Order created successfully');
        loadOrders();
        setShowOrderModal(false);
      }
    } catch (error) {
      toast.error('Failed to create order');
    }
  };

  const calculateProgress = (order: Order) => {
    if (order.totalMilestones === 0) return 0;
    return (order.completedMilestones / order.totalMilestones) * 100;
  };

  if (!user || user.role !== 'brand') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart className="h-16 w-16 text-red-500 mx-auto mb-4" />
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
              <h1 className="text-2xl font-semibold text-gray-900">Orders & Payments</h1>
              <p className="text-sm text-gray-600 mt-1">
                Manage your influencer orders, payments, and project milestones
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadOrders}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <button
                onClick={() => setShowOrderModal(true)}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Order
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {orders.length}
                  </p>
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
                  <p className="text-sm font-medium text-gray-600">Total Spent</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    ₹{orders.reduce((sum, order) => sum + order.finalAmount, 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Zap className="h-5 w-5 text-yellow-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Orders</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {orders.filter(order => ['active', 'in_progress', 'review'].includes(order.status)).length}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-purple-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Escrow Amount</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    ₹{orders.filter(order => order.paymentStatus === 'escrow').reduce((sum, order) => sum + order.escrowAmount, 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Status Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-8">
            {statusTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search orders, campaigns, or influencers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="in_progress">In Progress</option>
                <option value="review">Under Review</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              {/* Payment Filter */}
              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Payments</option>
                <option value="pending">Payment Pending</option>
                <option value="paid">Paid</option>
                <option value="escrow">In Escrow</option>
                <option value="released">Released</option>
                <option value="refunded">Refunded</option>
              </select>
            </div>
          </div>
        </Card>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading orders...</p>
          </div>
        ) : (
          <>
            {/* Orders Table */}
            <Card>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Order Details
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Influencer
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Payment
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Progress
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Due Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              #{order.id.slice(-6)}
                            </div>
                            <div className="text-sm text-gray-500">
                              {order.campaignTitle}
                            </div>
                            <div className="text-xs text-gray-400">
                              {order.packageName}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-8 w-8">
                              <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="text-sm font-medium text-gray-700">
                                  {order.influencerName.charAt(0)}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {order.influencerName}
                              </div>
                              <div className="text-sm text-gray-500">
                                @{order.influencerUsername}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {getStatusIcon(order.status)}
                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(order.status)}`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace('_', ' ')}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPaymentStatusColor(order.paymentStatus)}`}>
                            {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${calculateProgress(order)}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-600">
                              {order.completedMilestones}/{order.totalMilestones}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            ₹{order.finalAmount.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">
                            {order.discount && `${order.discount}% off`}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(order.dueDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setSelectedOrder(order);
                                setShowOrderModal(true);
                              }}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            
                            {order.status === 'review' && (
                              <>
                                <button
                                  onClick={() => handleOrderAction(order.id, 'approve')}
                                  className="text-green-600 hover:text-green-900"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleOrderAction(order.id, 'revision')}
                                  className="text-orange-600 hover:text-orange-900"
                                >
                                  <RotateCcw className="h-4 w-4" />
                                </button>
                              </>
                            )}

                            {order.paymentStatus === 'pending' && (
                              <button
                                onClick={() => handleOrderAction(order.id, 'pay')}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                <CreditCard className="h-4 w-4" />
                              </button>
                            )}

                            <button className="text-gray-600 hover:text-gray-900">
                              <MessageCircle className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* No Results */}
            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
                <p className="text-gray-500 mb-6">
                  {activeTab === 'all' 
                    ? 'Start creating orders to work with influencers.'
                    : `No orders with ${activeTab} status found.`}
                </p>
                <button
                  onClick={() => setShowOrderModal(true)}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Order
                </button>
              </div>
            )}
          </>
        )}

        {/* Order Details Modal */}
        {showOrderModal && selectedOrder && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Order Details</h3>
                  <button
                    onClick={() => setShowOrderModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Order Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Order ID</label>
                      <p className="mt-1 text-sm text-gray-900">#{selectedOrder.id}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Campaign</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedOrder.campaignTitle}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Influencer</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedOrder.influencerName}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Package</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedOrder.packageName}</p>
                    </div>
                  </div>

                  {/* Milestones */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Milestones</h4>
                    <div className="space-y-3">
                      {selectedOrder.milestones.map((milestone) => (
                        <div key={milestone.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <h5 className="text-sm font-medium text-gray-900">{milestone.title}</h5>
                            <p className="text-xs text-gray-500">Due: {new Date(milestone.dueDate).toLocaleDateString()}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-medium text-gray-900">
                              ₹{milestone.amount.toLocaleString()}
                            </span>
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(milestone.status)}`}>
                              {milestone.status.charAt(0).toUpperCase() + milestone.status.slice(1)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Payment Breakdown</h4>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Base Amount:</span>
                        <span>₹{selectedOrder.price.toLocaleString()}</span>
                      </div>
                      {selectedOrder.discount && (
                        <div className="flex justify-between text-sm text-green-600">
                          <span>Discount ({selectedOrder.discount}%):</span>
                          <span>-₹{((selectedOrder.price * selectedOrder.discount) / 100).toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span>Platform Fee:</span>
                        <span>₹{selectedOrder.platformFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>GST:</span>
                        <span>₹{selectedOrder.gstAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm font-medium border-t pt-2">
                        <span>Final Amount:</span>
                        <span>₹{selectedOrder.finalAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end space-x-3">
                    {selectedOrder.status === 'review' && (
                      <>
                        <button
                          onClick={() => {
                            handleOrderAction(selectedOrder.id, 'approve');
                            setShowOrderModal(false);
                          }}
                          className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            handleOrderAction(selectedOrder.id, 'revision');
                            setShowOrderModal(false);
                          }}
                          className="px-4 py-2 text-sm font-medium text-orange-700 bg-orange-100 border border-orange-300 rounded-md hover:bg-orange-200"
                        >
                          Request Revision
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => setShowOrderModal(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Create Order Modal */}
        {showOrderModal && !selectedOrder && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Order</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Campaign</label>
                      <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option value="">Select Campaign</option>
                        <option value="1">Summer Product Launch</option>
                        <option value="2">Holiday Collection</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Influencer</label>
                      <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option value="">Select Influencer</option>
                        <option value="1">Sarah Johnson</option>
                        <option value="2">Mike Chen</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Package</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option value="">Select Package</option>
                      <option value="1">Basic Package - ₹10,000</option>
                      <option value="2">Premium Package - ₹25,000</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Price</label>
                    <input
                      type="number"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="10000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Coupon Code (Optional)</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="SUMMER10"
                    />
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowOrderModal(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                    >
                      Create Order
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
}
