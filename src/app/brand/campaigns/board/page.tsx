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
  Users,
  Calendar,
  DollarSign,
  Target,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Pause,
  Play,
  Edit,
  Trash2,
  MessageCircle,
  Eye,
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
  Copy,
  Archive,
  Flag,
  Bell,
  Settings
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface CampaignTask {
  id: string;
  campaignId: string;
  campaignTitle: string;
  title: string;
  description: string;
  status: 'backlog' | 'in-progress' | 'review' | 'approved' | 'completed' | 'on-hold';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee: {
    id: string;
    name: string;
    avatar: string;
    platform: string;
  };
  dueDate: string;
  budget: number;
  progress: number;
  deliverables: string[];
  attachments: string[];
  comments: {
    id: string;
    user: string;
    message: string;
    timestamp: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

interface Campaign {
  id: string;
  title: string;
  status: string;
  budget: number;
  spend: number;
  startDate: string;
  endDate: string;
  influencers: number;
  completedTasks: number;
  totalTasks: number;
}

export default function CampaignBoardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [tasks, setTasks] = useState<CampaignTask[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  const statusColumns = [
    { id: 'backlog', title: 'Backlog', color: 'bg-gray-100', textColor: 'text-gray-700' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100', textColor: 'text-blue-700' },
    { id: 'review', title: 'Under Review', color: 'bg-yellow-100', textColor: 'text-yellow-700' },
    { id: 'approved', title: 'Approved', color: 'bg-green-100', textColor: 'text-green-700' },
    { id: 'completed', title: 'Completed', color: 'bg-purple-100', textColor: 'text-purple-700' },
    { id: 'on-hold', title: 'On Hold', color: 'bg-red-100', textColor: 'text-red-700' }
  ];

  useEffect(() => {
    if (user && user.role === 'brand') {
      loadCampaignBoard();
    }
  }, [user]);

  const loadCampaignBoard = async () => {
    setLoading(true);
    try {
      // Load campaigns
      const campaignsResponse = await api.campaigns.listCampaigns();
      if (campaignsResponse.success && campaignsResponse.data) {
        const responseData = campaignsResponse.data as any;
        const campaignsArray = responseData.campaigns || responseData.data || [];
        setCampaigns(campaignsArray);
      }

      // Load tasks
      const tasksResponse = await api.campaigns.getCampaignTasks();
      if (tasksResponse.success && tasksResponse.data) {
        setTasks(tasksResponse.data as CampaignTask[]);
      }
    } catch (error) {
      toast.error('Failed to load campaign board');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'in-progress': return <Clock className="h-4 w-4 text-blue-500" />;
      case 'review': return <Eye className="h-4 w-4 text-yellow-500" />;
      case 'on-hold': return <Pause className="h-4 w-4 text-red-500" />;
      case 'approved': return <Award className="h-4 w-4 text-green-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.assignee.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCampaign = selectedCampaign === 'all' || task.campaignId === selectedCampaign;
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    
    return matchesSearch && matchesCampaign && matchesStatus && matchesPriority;
  });

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, newStatus: string) => {
    e.preventDefault();
    if (!draggedTask) return;

    try {
      // Update task status
      const response = await api.campaigns.updateTaskStatus(draggedTask, newStatus);
      if (response.success) {
        setTasks(tasks.map(task => 
          task.id === draggedTask ? { ...task, status: newStatus as any } : task
        ));
        toast.success('Task status updated');
      }
    } catch (error) {
      toast.error('Failed to update task status');
    }
    setDraggedTask(null);
  };

  const handleTaskAction = async (taskId: string, action: string) => {
    try {
      switch (action) {
        case 'approve':
          await api.campaigns.approveTask(taskId);
          toast.success('Task approved');
          break;
        case 'reject':
          await api.campaigns.rejectTask(taskId);
          toast.success('Task rejected');
          break;
        case 'pause':
          await api.campaigns.pauseTask(taskId);
          toast.success('Task paused');
          break;
        case 'resume':
          await api.campaigns.resumeTask(taskId);
          toast.success('Task resumed');
          break;
      }
      loadCampaignBoard(); // Reload to get updated data
    } catch (error) {
      toast.error('Failed to perform action');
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
              <h1 className="text-2xl font-semibold text-gray-900">Campaign Management Board</h1>
              <p className="text-sm text-gray-600 mt-1">
                Manage your influencer campaigns and track deliverables
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadCampaignBoard}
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

        {/* Campaign Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Target className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {campaigns.filter(c => c.status === 'active').length}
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
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed Tasks</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {tasks.filter(t => t.status === 'completed').length}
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
                    <Clock className="h-5 w-5 text-yellow-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {tasks.filter(t => t.status === 'in-progress').length}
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
                    <DollarSign className="h-5 w-5 text-purple-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Budget</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    ₹{campaigns.reduce((sum, c) => sum + c.budget, 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tasks, campaigns, or influencers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              {/* Campaign Filter */}
              <select
                value={selectedCampaign}
                onChange={(e) => setSelectedCampaign(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Campaigns</option>
                {campaigns.map((campaign) => (
                  <option key={campaign.id} value={campaign.id}>{campaign.title}</option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                {statusColumns.map((status) => (
                  <option key={status.id} value={status.id}>{status.title}</option>
                ))}
              </select>

              {/* Priority Filter */}
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Priorities</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              {/* Filters Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                  showFilters ? 'bg-blue-100 text-blue-600' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </button>
            </div>
          </div>
        </Card>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading campaign board...</p>
          </div>
        ) : (
          /* Kanban Board */
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
            {statusColumns.map((column) => (
              <div key={column.id} className="space-y-4">
                {/* Column Header */}
                <div className={`${column.color} ${column.textColor} px-4 py-2 rounded-lg`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">{column.title}</h3>
                    <span className="text-sm bg-white bg-opacity-50 px-2 py-1 rounded-full">
                      {filteredTasks.filter(task => task.status === column.id).length}
                    </span>
                  </div>
                </div>

                {/* Column Content */}
                <div
                  className="min-h-[600px] bg-gray-50 rounded-lg p-4"
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, column.id)}
                >
                  <div className="space-y-3">
                    {filteredTasks
                      .filter(task => task.status === column.id)
                      .map((task) => (
                        <div
                          key={task.id}
                          draggable
                          onDragStart={(e) => handleDragStart(e, task.id)}
                          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-move"
                        >
                          {/* Task Header */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                                {task.title}
                              </h4>
                              <p className="text-xs text-gray-500 mt-1">
                                {task.campaignTitle}
                              </p>
                            </div>
                            <div className="flex items-center space-x-1">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                              <button className="p-1 text-gray-400 hover:text-gray-600">
                                <MoreVertical className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          {/* Task Description */}
                          <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                            {task.description}
                          </p>

                          {/* Assignee */}
                          <div className="flex items-center mb-3">
                            <div className="flex-shrink-0 h-6 w-6">
                              <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="text-xs font-medium text-gray-700">
                                  {task.assignee.name.charAt(0)}
                                </span>
                              </div>
                            </div>
                            <div className="ml-2">
                              <p className="text-xs font-medium text-gray-900">{task.assignee.name}</p>
                              <p className="text-xs text-gray-500 capitalize">{task.assignee.platform}</p>
                            </div>
                          </div>

                          {/* Progress */}
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-gray-600">Progress</span>
                              <span className="text-xs font-medium text-gray-900">{task.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full transition-all"
                                style={{ width: `${task.progress}%` }}
                              ></div>
                            </div>
                          </div>

                          {/* Task Footer */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="text-xs text-gray-500">
                                ₹{task.budget.toLocaleString()}
                              </span>
                              <span className="text-xs text-gray-500">•</span>
                              <span className="text-xs text-gray-500">
                                {new Date(task.dueDate).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              {task.comments.length > 0 && (
                                <span className="text-xs text-gray-500">
                                  {task.comments.length} 💬
                                </span>
                              )}
                              {task.attachments.length > 0 && (
                                <span className="text-xs text-gray-500">
                                  📎 {task.attachments.length}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          {column.id === 'review' && (
                            <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-100">
                              <button
                                onClick={() => handleTaskAction(task.id, 'approve')}
                                className="flex-1 bg-green-600 text-white py-1 px-2 rounded text-xs hover:bg-green-700"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleTaskAction(task.id, 'reject')}
                                className="flex-1 bg-red-600 text-white py-1 px-2 rounded text-xs hover:bg-red-700"
                              >
                                Reject
                              </button>
                            </div>
                          )}

                          {column.id === 'in-progress' && (
                            <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-100">
                              <button
                                onClick={() => handleTaskAction(task.id, 'pause')}
                                className="flex-1 bg-yellow-600 text-white py-1 px-2 rounded text-xs hover:bg-yellow-700"
                              >
                                Pause
                              </button>
                              <button
                                onClick={() => router.push(`/brand/campaigns/tasks/${task.id}`)}
                                className="flex-1 bg-blue-600 text-white py-1 px-2 rounded text-xs hover:bg-blue-700"
                              >
                                View
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-8">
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
                    <p className="text-xs text-gray-600">Start a new influencer campaign</p>
                  </div>
                </Link>
                
                <Link
                  href="/discover"
                  className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <Users className="h-6 w-6 text-green-600 mr-3" />
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Find Influencers</h4>
                    <p className="text-xs text-gray-600">Discover new creators</p>
                  </div>
                </Link>
                
                <Link
                  href="/brand/campaigns/analytics"
                  className="flex items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                >
                  <BarChart3 className="h-6 w-6 text-purple-600 mr-3" />
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">View Analytics</h4>
                    <p className="text-xs text-gray-600">Campaign performance reports</p>
                  </div>
                </Link>
                
                <Link
                  href="/brand/campaigns/templates"
                  className="flex items-center p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                >
                  <Copy className="h-6 w-6 text-orange-600 mr-3" />
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Templates</h4>
                    <p className="text-xs text-gray-600">Campaign templates</p>
                  </div>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
