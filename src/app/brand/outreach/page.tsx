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
  Mail,
  Users,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Pause,
  Play,
  Edit,
  Trash2,
  Copy,
  Download,
  Share2,
  RefreshCw,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Star,
  Award,
  Zap,
  ArrowRight,
  ArrowLeft,
  Move,
  Archive,
  Flag,
  Bell,
  Settings,
  Send,
  Eye,
  Target,
  MessageSquare,
  FileText,
  Save,
  AlertCircle
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  variables: string[];
  category: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

interface BulkOutreach {
  id: string;
  name: string;
  campaignId: string;
  campaignTitle: string;
  templateId: string;
  templateName: string;
  subject: string;
  body: string;
  targetInfluencers: number;
  sentCount: number;
  openedCount: number;
  repliedCount: number;
  status: 'draft' | 'scheduled' | 'active' | 'paused' | 'completed' | 'failed';
  scheduledAt: string;
  settings: {
    sendInterval: number;
    maxPerHour: number;
  };
  createdAt: string;
  updatedAt: string;
}

interface SavedSearch {
  id: string;
  name: string;
  searchCriteria: {
    platform?: string;
    category?: string;
    followers_min?: number;
    followers_max?: number;
    engagement_min?: number;
  };
  alertEnabled: boolean;
  alertFrequency: string;
  createdAt: string;
}

export default function OutreachPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('templates');
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [bulkCampaigns, setBulkCampaigns] = useState<BulkOutreach[]>([]);
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (user && user.role === 'brand') {
      loadData();
    }
  }, [user, activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'templates') {
        const templatesResponse = await api.brands.getEmailTemplates();
        if (templatesResponse.success) {
          setTemplates(templatesResponse.data as EmailTemplate[]);
        }
      } else if (activeTab === 'campaigns') {
        const campaignsResponse = await api.brands.getBulkOutreach();
        if (campaignsResponse.success) {
          setBulkCampaigns(campaignsResponse.data as BulkOutreach[]);
        }
      } else if (activeTab === 'searches') {
        const searchesResponse = await api.brands.getSavedSearches();
        if (searchesResponse.success) {
          setSavedSearches(searchesResponse.data as SavedSearch[]);
        }
      }
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50 border-green-200';
      case 'draft': return 'text-gray-600 bg-gray-50 border-gray-200';
      case 'scheduled': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'paused': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'completed': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'failed': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <div className="w-2 h-2 bg-green-500 rounded-full"></div>;
      case 'scheduled': return <div className="w-2 h-2 bg-blue-500 rounded-full"></div>;
      case 'paused': return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>;
      case 'completed': return <div className="w-2 h-2 bg-purple-500 rounded-full"></div>;
      case 'failed': return <div className="w-2 h-2 bg-red-500 rounded-full"></div>;
      case 'draft': return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
      default: return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
    }
  };

  const handleCreateTemplate = async (templateData: Partial<EmailTemplate>) => {
    try {
      const response = await api.brands.createEmailTemplate(templateData);
      if (response.success) {
        toast.success('Email template created successfully');
        setShowCreateModal(false);
        loadData();
      }
    } catch (error) {
      toast.error('Failed to create template');
    }
  };

  const handleCreateBulkCampaign = async (campaignData: any) => {
    try {
      const response = await api.brands.createBulkOutreach(campaignData);
      if (response.success) {
        toast.success('Bulk outreach campaign created successfully');
        setShowBulkModal(false);
        loadData();
      }
    } catch (error) {
      toast.error('Failed to create bulk campaign');
    }
  };

  const handleSaveSearch = async (searchData: any) => {
    try {
      const response = await api.brands.saveSearch(searchData);
      if (response.success) {
        toast.success('Search saved successfully');
        loadData();
      }
    } catch (error) {
      toast.error('Failed to save search');
    }
  };

  if (!user || user.role !== 'brand') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Mail className="h-16 w-16 text-red-500 mx-auto mb-4" />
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
              <h1 className="text-2xl font-semibold text-gray-900">Bulk Outreach & Templates</h1>
              <p className="text-sm text-gray-600 mt-1">
                Manage email templates and bulk outreach campaigns
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadData}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              {activeTab === 'templates' && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Template
                </button>
              )}
              {activeTab === 'campaigns' && (
                <button
                  onClick={() => setShowBulkModal(true)}
                  className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Campaign
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-8">
            {[
              { id: 'templates', label: 'Email Templates', icon: FileText },
              { id: 'campaigns', label: 'Bulk Campaigns', icon: Send },
              { id: 'searches', label: 'Saved Searches', icon: Search }
            ].map((tab) => (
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

        {/* Search */}
        <Card className="mb-6">
          <div className="p-6">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>
          </div>
        </Card>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        ) : (
          <>
            {/* Email Templates Tab */}
            {activeTab === 'templates' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {templates.map((template) => (
                    <Card key={template.id} className="hover:shadow-lg transition-shadow">
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-medium text-gray-900">{template.name}</h3>
                            <p className="text-sm text-gray-500 mt-1">{template.category}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            {template.isDefault && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                Default
                              </span>
                            )}
                            <button className="p-1 text-gray-400 hover:text-gray-600">
                              <MoreVertical className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Subject</h4>
                          <p className="text-sm text-gray-900">{template.subject}</p>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Body Preview</h4>
                          <p className="text-sm text-gray-600 line-clamp-3">{template.body}</p>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Variables</h4>
                          <div className="flex flex-wrap gap-1">
                            {template.variables.map((variable) => (
                              <span
                                key={variable}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                              >
                                {variable}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            {new Date(template.updatedAt).toLocaleDateString()}
                          </span>
                          <div className="flex items-center space-x-2">
                            <button className="text-sm text-blue-600 hover:text-blue-800">
                              Edit
                            </button>
                            <button className="text-sm text-blue-600 hover:text-blue-800">
                              Use
                            </button>
                            <button className="text-sm text-gray-600 hover:text-gray-800">
                              Copy
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Bulk Campaigns Tab */}
            {activeTab === 'campaigns' && (
              <div className="space-y-6">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Campaign
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Template
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Target
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Sent/Opened/Replied
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Scheduled
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {bulkCampaigns.map((campaign) => (
                        <tr key={campaign.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                              <div className="text-sm text-gray-500">{campaign.campaignTitle}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {campaign.templateName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {getStatusIcon(campaign.status)}
                              <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(campaign.status)}`}>
                                {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {campaign.targetInfluencers.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {campaign.sentCount}/{campaign.openedCount}/{campaign.repliedCount}
                            </div>
                            <div className="text-xs text-gray-500">
                              {campaign.openedCount > 0 ? ((campaign.openedCount / campaign.sentCount) * 100).toFixed(1) : 0}% open rate
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(campaign.scheduledAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button className="text-blue-600 hover:text-blue-900">View</button>
                              {campaign.status === 'active' && (
                                <button className="text-yellow-600 hover:text-yellow-900">Pause</button>
                              )}
                              {campaign.status === 'paused' && (
                                <button className="text-green-600 hover:text-green-900">Resume</button>
                              )}
                              <button className="text-gray-600 hover:text-gray-900">Edit</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Saved Searches Tab */}
            {activeTab === 'searches' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedSearches.map((search) => (
                    <Card key={search.id} className="hover:shadow-lg transition-shadow">
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-medium text-gray-900">{search.name}</h3>
                            <p className="text-sm text-gray-500 mt-1">
                              {search.alertEnabled ? 'Alerts enabled' : 'Alerts disabled'}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            {search.alertEnabled && (
                              <Bell className="h-4 w-4 text-blue-500" />
                            )}
                            <button className="p-1 text-gray-400 hover:text-gray-600">
                              <MoreVertical className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Search Criteria</h4>
                          <div className="space-y-1">
                            {search.searchCriteria.platform && (
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Platform:</span>
                                <span className="text-gray-900 capitalize">{search.searchCriteria.platform}</span>
                              </div>
                            )}
                            {search.searchCriteria.category && (
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Category:</span>
                                <span className="text-gray-900 capitalize">{search.searchCriteria.category}</span>
                              </div>
                            )}
                            {search.searchCriteria.followers_min && search.searchCriteria.followers_max && (
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Followers:</span>
                                <span className="text-gray-900">
                                  {search.searchCriteria.followers_min.toLocaleString()} - {search.searchCriteria.followers_max.toLocaleString()}
                                </span>
                              </div>
                            )}
                            {search.searchCriteria.engagement_min && (
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Min Engagement:</span>
                                <span className="text-gray-900">{search.searchCriteria.engagement_min}%</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            {new Date(search.createdAt).toLocaleDateString()}
                          </span>
                          <div className="flex items-center space-x-2">
                            <button className="text-sm text-blue-600 hover:text-blue-800">
                              Run Search
                            </button>
                            <button className="text-sm text-gray-600 hover:text-gray-800">
                              Edit
                            </button>
                            <button className="text-sm text-red-600 hover:text-red-800">
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Create Template Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Create Email Template</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Template Name</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Campaign Invitation"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Subject</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Exciting Collaboration Opportunity"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Body</label>
                    <textarea
                      rows={6}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Hi {{influencer_name}},&#10;&#10;We would love to collaborate with you on our upcoming campaign.&#10;&#10;Campaign: {{campaign_title}}&#10;Budget: {{budget}}&#10;&#10;Let us know if you're interested!&#10;&#10;Best regards,&#10;{{brand_name}}"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option value="campaign_invite">Campaign Invitation</option>
                      <option value="follow_up">Follow Up</option>
                      <option value="general">General</option>
                    </select>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label className="ml-2 text-sm text-gray-700">Set as default template</label>
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowCreateModal(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                    >
                      Create Template
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Create Bulk Campaign Modal */}
        {showBulkModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Create Bulk Outreach Campaign</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Campaign Name</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Summer Campaign Outreach"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Select Campaign</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option value="">Choose a campaign</option>
                      <option value="1">Summer Product Launch</option>
                      <option value="2">Holiday Collection</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Select Template</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option value="">Choose a template</option>
                      {templates.map((template) => (
                        <option key={template.id} value={template.id}>{template.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Target Influencers</label>
                    <input
                      type="number"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Number of influencers to target"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Schedule</label>
                    <input
                      type="datetime-local"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowBulkModal(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                    >
                      Create Campaign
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
