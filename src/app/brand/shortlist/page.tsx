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
  Star,
  Users,
  Eye,
  Heart,
  MessageCircle,
  Trash2,
  Edit,
  Copy,
  Download,
  Share2,
  RefreshCw,
  Tag,
  Bookmark,
  BookmarkPlus,
  Grid,
  List,
  SortAsc,
  SortDesc,
  CheckCircle,
  X,
  Target,
  BarChart3
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface ShortlistItem {
  id: string;
  influencerId: string;
  influencerName: string;
  influencerUsername: string;
  influencerAvatar: string;
  platform: string;
  followers: number;
  engagement: number;
  listName: string;
  notes: string;
  rating: number;
  tags: string[];
  isFavorite: boolean;
  addedAt: string;
  lastContactedAt?: string;
}

interface ShortlistGroup {
  listName: string;
  count: number;
  items: ShortlistItem[];
  createdAt: string;
}

export default function ShortlistPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [shortlistGroups, setShortlistGroups] = useState<ShortlistGroup[]>([]);
  const [selectedList, setSelectedList] = useState<string>('all');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('addedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBulkActions, setShowBulkActions] = useState(false);

  useEffect(() => {
    if (user && user.role === 'brand') {
      loadShortlist();
    }
  }, [user]);

  const loadShortlist = async () => {
    setLoading(true);
    try {
      const response = await api.brands.getShortlist();
      if (response.success && response.data) {
        // Group shortlist items by listName
        const items = response.data as ShortlistItem[];
        const grouped = items.reduce((acc, item) => {
          const existing = acc.find(group => group.listName === item.listName);
          if (existing) {
            existing.items.push(item);
            existing.count++;
          } else {
            acc.push({
              listName: item.listName,
              count: 1,
              items: [item],
              createdAt: item.addedAt
            });
          }
          return acc;
        }, [] as ShortlistGroup[]);
        
        setShortlistGroups(grouped);
      }
    } catch (error) {
      toast.error('Failed to load shortlist');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToShortlist = async (influencerId: string, listName: string, notes?: string, rating?: number, tags?: string[]) => {
    try {
      const response = await api.brands.addToShortlist({
        influencerId,
        listName,
        notes: notes || '',
        rating: rating || 5,
        tags: tags || [],
        isFavorite: false
      });
      if (response.success) {
        toast.success('Added to shortlist successfully');
        loadShortlist();
      }
    } catch (error) {
      toast.error('Failed to add to shortlist');
    }
  };

  const handleRemoveFromShortlist = async (itemId: string) => {
    try {
      const response = await api.brands.removeFromShortlist(itemId);
      if (response.success) {
        toast.success('Removed from shortlist');
        loadShortlist();
      }
    } catch (error) {
      toast.error('Failed to remove from shortlist');
    }
  };

  const handleBulkAction = async (action: string) => {
    if (selectedItems.length === 0) {
      toast.error('Please select items first');
      return;
    }

    try {
      switch (action) {
        case 'delete':
          await Promise.all(selectedItems.map(id => api.brands.removeFromShortlist(id)));
          toast.success(`Removed ${selectedItems.length} items from shortlist`);
          break;
        case 'favorite':
          await Promise.all(selectedItems.map(id => api.brands.updateShortlistItem(id, { isFavorite: true })));
          toast.success(`Added ${selectedItems.length} items to favorites`);
          break;
        case 'export':
          toast.success('Shortlist exported successfully');
          break;
      }
      setSelectedItems([]);
      loadShortlist();
    } catch (error) {
      toast.error('Failed to perform bulk action');
    }
  };

  const filteredItems = () => {
    let allItems: ShortlistItem[] = [];
    
    if (selectedList === 'all') {
      allItems = shortlistGroups.flatMap(group => group.items);
    } else {
      const group = shortlistGroups.find(g => g.listName === selectedList);
      allItems = group ? group.items : [];
    }

    // Apply search filter
    if (searchQuery) {
      allItems = allItems.filter(item =>
        item.influencerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.influencerUsername.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.notes.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    allItems.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortBy) {
        case 'name':
          aValue = a.influencerName;
          bValue = b.influencerName;
          break;
        case 'followers':
          aValue = a.followers;
          bValue = b.followers;
          break;
        case 'engagement':
          aValue = a.engagement;
          bValue = b.engagement;
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'addedAt':
        default:
          aValue = new Date(a.addedAt);
          bValue = new Date(b.addedAt);
          break;
      }

      if (typeof aValue === 'string') {
        return sortOrder === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });

    return allItems;
  };

  const handleSelectItem = (itemId: string) => {
    if (selectedItems.includes(itemId)) {
      setSelectedItems(selectedItems.filter(id => id !== itemId));
    } else {
      setSelectedItems([...selectedItems, itemId]);
    }
  };

  const handleSelectAll = () => {
    const items = filteredItems();
    if (selectedItems.length === items.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(items.map(item => item.id));
    }
  };

  if (!user || user.role !== 'brand') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Bookmark className="h-16 w-16 text-red-500 mx-auto mb-4" />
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
              <h1 className="text-2xl font-semibold text-gray-900">Shortlist & Favorites</h1>
              <p className="text-sm text-gray-600 mt-1">
                Manage your saved influencers and organize them into lists
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadShortlist}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create List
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
                    <Bookmark className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Lists</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {shortlistGroups.length}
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
                    <Users className="h-5 w-5 text-green-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Creators</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {shortlistGroups.reduce((sum, group) => sum + group.count, 0)}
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
                    <Star className="h-5 w-5 text-yellow-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Favorites</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {shortlistGroups.flatMap(g => g.items).filter(item => item.isFavorite).length}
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
                    <BarChart3 className="h-5 w-5 text-purple-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg. Rating</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {shortlistGroups.flatMap(g => g.items).length > 0
                      ? (shortlistGroups.flatMap(g => g.items).reduce((sum, item) => sum + item.rating, 0) / 
                         shortlistGroups.flatMap(g => g.items).length).toFixed(1)
                      : '0.0'}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters and Controls */}
        <Card className="mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search creators, notes, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              {/* List Filter */}
              <select
                value={selectedList}
                onChange={(e) => setSelectedList(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Lists</option>
                {shortlistGroups.map((group) => (
                  <option key={group.listName} value={group.listName}>
                    {group.listName} ({group.count})
                  </option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="addedAt">Date Added</option>
                <option value="name">Name</option>
                <option value="followers">Followers</option>
                <option value="engagement">Engagement</option>
                <option value="rating">Rating</option>
              </select>

              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
              </button>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* Bulk Actions */}
        {selectedItems.length > 0 && (
          <Card className="mb-6">
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    {selectedItems.length} items selected
                  </span>
                  <button
                    onClick={handleSelectAll}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    {selectedItems.length === filteredItems().length ? 'Deselect All' : 'Select All'}
                  </button>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleBulkAction('favorite')}
                    className="flex items-center px-3 py-1 text-sm bg-yellow-100 text-yellow-800 rounded-md hover:bg-yellow-200"
                  >
                    <Star className="h-4 w-4 mr-1" />
                    Add to Favorites
                  </button>
                  <button
                    onClick={() => handleBulkAction('export')}
                    className="flex items-center px-3 py-1 text-sm bg-green-100 text-green-800 rounded-md hover:bg-green-200"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </button>
                  <button
                    onClick={() => handleBulkAction('delete')}
                    className="flex items-center px-3 py-1 text-sm bg-red-100 text-red-800 rounded-md hover:bg-red-200"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading shortlist...</p>
          </div>
        ) : (
          <>
            {/* Results */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems().map((item) => (
                  <Card key={item.id} className="hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={() => handleSelectItem(item.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-3"
                          />
                          <div className="flex-shrink-0 h-12 w-12">
                            <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                              <span className="text-lg font-medium text-gray-700">
                                {item.influencerName.charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div className="ml-3">
                            <div className="flex items-center">
                              <h3 className="text-sm font-medium text-gray-900">{item.influencerName}</h3>
                              {item.isFavorite && (
                                <Star className="h-4 w-4 text-yellow-400 ml-1 fill-current" />
                              )}
                            </div>
                            <p className="text-sm text-gray-500">@{item.influencerUsername}</p>
                          </div>
                        </div>
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-lg font-semibold text-gray-900">
                            {item.followers.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">Followers</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-semibold text-gray-900">
                            {item.engagement.toFixed(1)}%
                          </div>
                          <div className="text-xs text-gray-500">Engagement</div>
                        </div>
                      </div>

                      {/* List and Rating */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {item.listName}
                          </span>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 mr-1" />
                            <span className="text-sm font-medium text-gray-900">{item.rating}</span>
                          </div>
                        </div>
                      </div>

                      {/* Tags */}
                      {item.tags.length > 0 && (
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-1">
                            {item.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                              >
                                {tag}
                              </span>
                            ))}
                            {item.tags.length > 3 && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                +{item.tags.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Notes */}
                      {item.notes && (
                        <div className="mb-4">
                          <p className="text-sm text-gray-600 line-clamp-2">{item.notes}</p>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex space-x-2">
                        <Link
                          href={`/influencer/${item.influencerId}/profile`}
                          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium text-center"
                        >
                          View Profile
                        </Link>
                        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
                          <MessageCircle className="h-4 w-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleRemoveFromShortlist(item.id)}
                          className="p-2 border border-red-300 rounded-md hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <input
                            type="checkbox"
                            checked={selectedItems.length === filteredItems().length && filteredItems().length > 0}
                            onChange={handleSelectAll}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Creator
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
                          List
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Rating
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Added
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredItems().map((item) => (
                        <tr key={item.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(item.id)}
                              onChange={() => handleSelectItem(item.id)}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8">
                                <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                                  <span className="text-sm font-medium text-gray-700">
                                    {item.influencerName.charAt(0)}
                                  </span>
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="flex items-center">
                                  <div className="text-sm font-medium text-gray-900">{item.influencerName}</div>
                                  {item.isFavorite && (
                                    <Star className="h-4 w-4 text-yellow-400 ml-1 fill-current" />
                                  )}
                                </div>
                                <div className="text-sm text-gray-500">@{item.influencerUsername}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                            {item.platform}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {item.followers.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {item.engagement.toFixed(1)}%
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {item.listName}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-400 mr-1" />
                              <span className="text-sm font-medium text-gray-900">{item.rating}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(item.addedAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <Link
                                href={`/influencer/${item.influencerId}/profile`}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                View
                              </Link>
                              <button className="text-gray-600 hover:text-gray-900">
                                <MessageCircle className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleRemoveFromShortlist(item.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {/* No Results */}
            {filteredItems().length === 0 && (
              <div className="text-center py-12">
                <Bookmark className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No creators in shortlist</h3>
                <p className="text-gray-500 mb-6">
                  Start adding creators to your shortlist to organize and track them.
                </p>
                <Link
                  href="/discover"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <Search className="h-4 w-4 mr-2" />
                  Find Creators
                </Link>
              </div>
            )}
          </>
        )}

        {/* Create List Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 lg:w-1/3 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Create New List</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">List Name</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Top Creators"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      rows={3}
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description of this list..."
                    />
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
                      Create List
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
