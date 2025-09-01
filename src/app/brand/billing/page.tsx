'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { 
  CreditCard,
  Download,
  RefreshCw,
  Plus,
  Trash2,
  Edit,
  Check,
  X,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Zap,
  Shield,
  Star,
  Crown,
  Rocket,
  Building2,
  Users,
  BarChart3,
  Eye,
  FileText,
  Receipt,
  Settings,
  Bell,
  Target,
  Briefcase
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface BillingOverview {
  currentPlan: {
    id: string;
    name: string;
    price: number;
    billingCycle: 'monthly' | 'yearly';
    features: string[];
    limits: {
      campaigns: number;
      searches: number;
      exports: number;
      teamMembers: number;
    };
    nextBillingDate: string;
    status: 'active' | 'cancelled' | 'past_due';
  };
  usage: {
    campaigns: { used: number; limit: number };
    searches: { used: number; limit: number };
    exports: { used: number; limit: number };
    teamMembers: { used: number; limit: number };
  };
  currentBalance: number;
  nextPaymentAmount: number;
  totalSpent: number;
  paymentMethods: PaymentMethod[];
  recentInvoices: Invoice[];
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'bank' | 'wallet';
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
  createdAt: string;
}

interface Invoice {
  id: string;
  number: string;
  amount: number;
  currency: string;
  status: 'paid' | 'pending' | 'failed' | 'cancelled';
  dueDate: string;
  paidAt?: string;
  description: string;
  downloadUrl: string;
  items: {
    description: string;
    amount: number;
    quantity: number;
  }[];
}

interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  billingCycle: 'monthly' | 'yearly';
  features: string[];
  limits: {
    campaigns: number;
    searches: number;
    exports: number;
    teamMembers: number;
  };
  popular: boolean;
  recommended: boolean;
}

export default function BillingPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [billingData, setBillingData] = useState<BillingOverview | null>(null);
  const [availablePlans, setAvailablePlans] = useState<SubscriptionPlan[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'subscription', label: 'Subscription', icon: Crown },
    { id: 'payment-methods', label: 'Payment Methods', icon: CreditCard },
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'usage', label: 'Usage Analytics', icon: TrendingUp },
  ];

  useEffect(() => {
    if (user && user.role === 'brand') {
      loadBillingData();
      loadAvailablePlans();
    }
  }, [user]);

  const loadBillingData = async () => {
    setLoading(true);
    try {
      const response = await api.billing.getBillingOverview();
      if (response.success && response.data) {
        setBillingData(response.data as BillingOverview);
      }
    } catch (error) {
      toast.error('Failed to load billing data');
    } finally {
      setLoading(false);
    }
  };

  const loadAvailablePlans = async () => {
    try {
      // Mock data for available plans
      setAvailablePlans([
        {
          id: 'starter',
          name: 'Starter',
          description: 'Perfect for small brands getting started',
          price: 2999,
          billingCycle: 'monthly',
          features: ['5 Active Campaigns', '50 Searches/month', '10 Exports/month', '2 Team Members', 'Basic Analytics', 'Email Support'],
          limits: { campaigns: 5, searches: 50, exports: 10, teamMembers: 2 },
          popular: false,
          recommended: false
        },
        {
          id: 'professional',
          name: 'Professional',
          description: 'Best for growing brands and agencies',
          price: 7999,
          billingCycle: 'monthly',
          features: ['25 Active Campaigns', '200 Searches/month', '50 Exports/month', '10 Team Members', 'Advanced Analytics', 'Priority Support', 'Bulk Outreach'],
          limits: { campaigns: 25, searches: 200, exports: 50, teamMembers: 10 },
          popular: true,
          recommended: true
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          description: 'For large brands and agencies',
          price: 19999,
          billingCycle: 'monthly',
          features: ['Unlimited Campaigns', 'Unlimited Searches', 'Unlimited Exports', 'Unlimited Team Members', 'Custom Analytics', 'Dedicated Support', 'White Label', 'API Access'],
          limits: { campaigns: -1, searches: -1, exports: -1, teamMembers: -1 },
          popular: false,
          recommended: false
        }
      ]);
    } catch (error) {
      console.error('Failed to load plans:', error);
    }
  };

  const handleSubscribe = async (planId: string) => {
    try {
      const response = await api.billing.subscribe({
        planId,
        paymentMethod: 'razorpay'
      });
      if (response.success) {
        toast.success('Subscription updated successfully');
        loadBillingData();
        setShowUpgradeModal(false);
      }
    } catch (error) {
      toast.error('Failed to update subscription');
    }
  };

  const handleUpdateSubscription = async (planId: string, monthlyBudget?: number) => {
    try {
      const response = await api.billing.updateSubscription({
        plan: planId,
        monthlyBudget
      });
      if (response.success) {
        toast.success('Subscription updated successfully');
        loadBillingData();
      }
    } catch (error) {
      toast.error('Failed to update subscription');
    }
  };

  const handleCancelSubscription = async () => {
    try {
      const response = await api.billing.cancelSubscription();
      if (response.success) {
        toast.success('Subscription cancelled successfully');
        loadBillingData();
        setShowCancelModal(false);
      }
    } catch (error) {
      toast.error('Failed to cancel subscription');
    }
  };

  const handleAddPaymentMethod = async (paymentMethodId: string, isDefault: boolean) => {
    try {
      const response = await api.billing.addPaymentMethod({
        paymentMethodId,
        isDefault
      });
      if (response.success) {
        toast.success('Payment method added successfully');
        loadBillingData();
        setShowAddPaymentModal(false);
      }
    } catch (error) {
      toast.error('Failed to add payment method');
    }
  };

  const handleRemovePaymentMethod = async (paymentMethodId: string) => {
    try {
      const response = await api.billing.removePaymentMethod(paymentMethodId);
      if (response.success) {
        toast.success('Payment method removed successfully');
        loadBillingData();
      }
    } catch (error) {
      toast.error('Failed to remove payment method');
    }
  };

  const downloadInvoice = async (invoiceId: string) => {
    try {
      const response = await api.billing.downloadInvoice(invoiceId);
      if (response.success) {
        toast.success('Invoice downloaded successfully');
      }
    } catch (error) {
      toast.error('Failed to download invoice');
    }
  };

  const getUsagePercentage = (used: number, limit: number) => {
    if (limit === -1) return 0; // Unlimited
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const getPlanIcon = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'starter': return <Zap className="h-6 w-6" />;
      case 'professional': return <Crown className="h-6 w-6" />;
      case 'enterprise': return <Rocket className="h-6 w-6" />;
      default: return <Star className="h-6 w-6" />;
    }
  };

  if (!user || user.role !== 'brand') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <CreditCard className="h-16 w-16 text-red-500 mx-auto mb-4" />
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
              <h1 className="text-2xl font-semibold text-gray-900">Billing & Subscription</h1>
              <p className="text-sm text-gray-600 mt-1">
                Manage your subscription, payment methods, and billing history
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadBillingData}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <button
                onClick={() => setShowUpgradeModal(true)}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
              >
                <Crown className="h-4 w-4 mr-2" />
                Upgrade Plan
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading billing information...</p>
          </div>
        ) : billingData ? (
          <>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Current Plan Card */}
                <Card>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center">
                        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                          {getPlanIcon(billingData.currentPlan.name)}
                        </div>
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">
                            {billingData.currentPlan.name} Plan
                          </h3>
                          <p className="text-sm text-gray-600">
                            ₹{billingData.currentPlan.price.toLocaleString()}/{billingData.currentPlan.billingCycle}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                          billingData.currentPlan.status === 'active' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {billingData.currentPlan.status.charAt(0).toUpperCase() + billingData.currentPlan.status.slice(1)}
                        </span>
                        <button
                          onClick={() => setShowUpgradeModal(true)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          Change Plan
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-semibold text-gray-900">
                          {new Date(billingData.currentPlan.nextBillingDate).toLocaleDateString()}
                        </div>
                        <div className="text-sm text-gray-600">Next Billing</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-semibold text-gray-900">
                          ₹{billingData.nextPaymentAmount.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Next Payment</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-semibold text-gray-900">
                          ₹{billingData.totalSpent.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Total Spent</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-semibold text-gray-900">
                          ₹{billingData.currentBalance.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Current Balance</div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Usage Overview */}
                <Card>
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Usage Overview</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {Object.entries(billingData.usage).map(([key, usage]) => (
                        <div key={key}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700 capitalize">
                              {key.replace(/([A-Z])/g, ' $1')}
                            </span>
                            <span className="text-sm text-gray-500">
                              {usage.used}/{usage.limit === -1 ? '∞' : usage.limit}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${getUsageColor(getUsagePercentage(usage.used, usage.limit))}`}
                              style={{ width: `${getUsagePercentage(usage.used, usage.limit)}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Recent Invoices */}
                <Card>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">Recent Invoices</h3>
                      <Link
                        href="/brand/billing?tab=invoices"
                        className="text-sm text-blue-600 hover:text-blue-800"
                      >
                        View All
                      </Link>
                    </div>
                    <div className="space-y-3">
                      {billingData.recentInvoices.slice(0, 5).map((invoice) => (
                        <div key={invoice.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <div className="flex items-center">
                              <Receipt className="h-4 w-4 text-gray-400 mr-2" />
                              <span className="text-sm font-medium text-gray-900">
                                Invoice #{invoice.number}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{invoice.description}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-medium text-gray-900">
                              ₹{invoice.amount.toLocaleString()}
                            </span>
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              invoice.status === 'paid' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                            </span>
                            <button
                              onClick={() => downloadInvoice(invoice.id)}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Subscription Tab */}
            {activeTab === 'subscription' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {availablePlans.map((plan) => (
                    <Card key={plan.id} className={`relative ${plan.popular ? 'ring-2 ring-blue-500' : ''}`}>
                      {plan.popular && (
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <span className="bg-blue-500 text-white px-3 py-1 text-xs font-medium rounded-full">
                            Most Popular
                          </span>
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
                          {getPlanIcon(plan.name)}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">
                          {plan.name}
                        </h3>
                        <p className="text-sm text-gray-600 text-center mb-4">
                          {plan.description}
                        </p>
                        <div className="text-center mb-6">
                          <span className="text-3xl font-bold text-gray-900">
                            ₹{plan.price.toLocaleString()}
                          </span>
                          <span className="text-sm text-gray-600">/{plan.billingCycle}</span>
                        </div>
                        <ul className="space-y-2 mb-6">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <button
                          onClick={() => handleSubscribe(plan.id)}
                          className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                            billingData.currentPlan.id === plan.id
                              ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                              : plan.popular
                              ? 'bg-blue-600 text-white hover:bg-blue-700'
                              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                          }`}
                          disabled={billingData.currentPlan.id === plan.id}
                        >
                          {billingData.currentPlan.id === plan.id ? 'Current Plan' : 'Select Plan'}
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>

                {billingData.currentPlan.status === 'active' && (
                  <Card>
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">Cancel Subscription</h3>
                          <p className="text-sm text-gray-600">
                            You can cancel your subscription at any time. You'll continue to have access until your next billing date.
                          </p>
                        </div>
                        <button
                          onClick={() => setShowCancelModal(true)}
                          className="px-4 py-2 text-sm font-medium text-red-700 bg-red-100 border border-red-300 rounded-md hover:bg-red-200"
                        >
                          Cancel Subscription
                        </button>
                      </div>
                    </div>
                  </Card>
                )}
              </div>
            )}

            {/* Payment Methods Tab */}
            {activeTab === 'payment-methods' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Payment Methods</h3>
                  <button
                    onClick={() => setShowAddPaymentModal(true)}
                    className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Payment Method
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {billingData.paymentMethods.map((method) => (
                    <Card key={method.id}>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center">
                            <CreditCard className="h-8 w-8 text-gray-400 mr-3" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {method.brand.toUpperCase()} •••• {method.last4}
                              </p>
                              <p className="text-xs text-gray-500">
                                Expires {method.expiryMonth}/{method.expiryYear}
                              </p>
                            </div>
                          </div>
                          {method.isDefault && (
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                              Default
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            Added {new Date(method.createdAt).toLocaleDateString()}
                          </span>
                          <div className="flex items-center space-x-2">
                            {!method.isDefault && (
                              <button className="text-sm text-blue-600 hover:text-blue-800">
                                Set Default
                              </button>
                            )}
                            <button
                              onClick={() => handleRemovePaymentMethod(method.id)}
                              className="text-sm text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Invoices Tab */}
            {activeTab === 'invoices' && (
              <div className="space-y-6">
                <Card>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Invoice
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Description
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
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
                        {billingData.recentInvoices.map((invoice) => (
                          <tr key={invoice.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                #{invoice.number}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">{invoice.description}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                ₹{invoice.amount.toLocaleString()}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                invoice.status === 'paid' 
                                  ? 'bg-green-100 text-green-800'
                                  : invoice.status === 'pending'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {new Date(invoice.dueDate).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => downloadInvoice(invoice.id)}
                                  className="text-blue-600 hover:text-blue-900"
                                >
                                  <Download className="h-4 w-4" />
                                </button>
                                <button className="text-gray-600 hover:text-gray-900">
                                  <Eye className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            )}

            {/* Usage Analytics Tab */}
            {activeTab === 'usage' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {Object.entries(billingData.usage).map(([key, usage]) => (
                    <Card key={key}>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-medium text-gray-900 capitalize">
                            {key.replace(/([A-Z])/g, ' $1')}
                          </h3>
                          <div className="text-right">
                            <div className="text-2xl font-semibold text-gray-900">
                              {usage.used}
                            </div>
                            <div className="text-sm text-gray-500">
                              of {usage.limit === -1 ? '∞' : usage.limit}
                            </div>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                          <div
                            className={`h-3 rounded-full transition-all ${getUsageColor(getUsagePercentage(usage.used, usage.limit))}`}
                            style={{ width: `${getUsagePercentage(usage.used, usage.limit)}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {getUsagePercentage(usage.used, usage.limit).toFixed(1)}% used
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <Card>
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Usage Trends</h3>
                    <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
                      <span className="text-gray-500">Usage analytics chart placeholder</span>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <CreditCard className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No billing information available</h3>
            <p className="text-gray-500 mb-6">
              Subscribe to a plan to start using our services.
            </p>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <Crown className="h-4 w-4 mr-2" />
              Choose a Plan
            </button>
          </div>
        )}

        {/* Add Payment Method Modal */}
        {showAddPaymentModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 lg:w-1/3 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add Payment Method</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Card Number</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                      <input
                        type="text"
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">CVV</label>
                      <input
                        type="text"
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="123"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Cardholder Name</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label className="ml-2 text-sm text-gray-700">Set as default payment method</label>
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowAddPaymentModal(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                    >
                      Add Payment Method
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Cancel Subscription Modal */}
        {showCancelModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 lg:w-1/3 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Cancel Subscription</h3>
                <div className="mb-6">
                  <div className="flex items-center mb-4">
                    <AlertCircle className="h-8 w-8 text-red-500 mr-3" />
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">Are you sure?</h4>
                      <p className="text-sm text-gray-600">This action cannot be undone.</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    You'll continue to have access to your current plan until {billingData?.currentPlan.nextBillingDate}.
                    After that, your account will be downgraded to the free plan.
                  </p>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowCancelModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    Keep Subscription
                  </button>
                  <button
                    onClick={handleCancelSubscription}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700"
                  >
                    Cancel Subscription
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
