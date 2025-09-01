'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card } from '@/components/ui';
import { 
  Search,
  Filter,
  Grid,
  List,
  Star,
  Users,
  Heart,
  Eye,
  MapPin,
  Globe,
  Award,
  CheckCircle,
  X,
  SlidersHorizontal,
  SortAsc,
  SortDesc,
  Bookmark,
  BookmarkPlus,
  MessageCircle,
  ExternalLink,
  RefreshCw,
  Download
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface Influencer {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  languages: string[];
  categories: string[];
  platforms: {
    instagram?: { followers: number; engagement: number; verified: boolean };
    youtube?: { subscribers: number; views: number; verified: boolean };
    tiktok?: { followers: number; likes: number; verified: boolean };
    linkedin?: { followers: number; verified: boolean };
  };
  priceRange: {
    min: number;
    max: number;
  };
  averagePrice: number;
  rating: number;
  totalReviews: number;
  verified: boolean;
  fakeFollowerScore: number;
  responseRate: number;
  averageResponseTime: number;
  completedCampaigns: number;
  sampleContent: string[];
}

interface SearchFilters {
  platforms: string[];
  followerRange: { min: number; max: number };
  engagementRate: { min: number; max: number };
  regions: string[];
  languages: string[];
  categories: string[];
  fakeFollowerScore: { min: number; max: number };
  priceRange: { min: number; max: number };
  verified: boolean;
  responseRate: { min: number; max: number };
}

export default function DiscoverPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [influencers, setInfluencers] = useState<Influencer[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedInfluencers, setSelectedInfluencers] = useState<string[]>([]);
  const [filters, setFilters] = useState<SearchFilters>({
    platforms: [],
    followerRange: { min: 0, max: 10000000 },
    engagementRate: { min: 0, max: 100 },
    regions: [],
    languages: [],
    categories: [],
    fakeFollowerScore: { min: 0, max: 100 },
    priceRange: { min: 0, max: 1000000 },
    verified: false,
    responseRate: { min: 0, max: 100 }
  });

  useEffect(() => {
    loadInfluencers();
  }, []);

  useEffect(() => {
    // Debounce search to avoid too many API calls
    const timeoutId = setTimeout(() => {
      loadInfluencers();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, filters, sortBy, sortOrder]);

  const loadInfluencers = async () => {
    setLoading(true);
    try {
      // Build search parameters based on current filters and search query
      const searchParams: any = {
        page: 1,
        limit: 50,
        view: 'card'
      };

      // Add search query if exists
      if (searchQuery.trim()) {
        searchParams.query = searchQuery.trim();
      }

      // Add platform filter
      if (filters.platforms.length > 0) {
        searchParams.platform = filters.platforms.join(',');
      }

      // Add category filter
      if (filters.categories.length > 0) {
        searchParams.category = filters.categories.join(',');
      }

      // Add follower range
      if (filters.followerRange.min > 0) {
        searchParams.followers_min = filters.followerRange.min;
      }
      if (filters.followerRange.max < 10000000) {
        searchParams.followers_max = filters.followerRange.max;
      }

      // Add engagement filter
      if (filters.engagementRate.min > 0) {
        searchParams.engagement_min = filters.engagementRate.min;
      }

      // Add sorting
      searchParams.sort = sortBy === 'followers' ? 'followers' : 
                        sortBy === 'engagement' ? 'engagement_rate' :
                        sortBy === 'rating' ? 'rating' : 'relevance';

      const response = await api.brands.searchInfluencers(searchParams);
      if (response.success && response.data && response.data.influencers) {
        const influencersArray = response.data.influencers;
        
        // Map API response to our Influencer interface based on actual API structure
        const mappedInfluencers = influencersArray.map((creator: any) => ({
          id: creator.id.toString(),
          name: creator.user?.name || 'Unknown Creator',
          username: creator.socialHandles?.instagram || creator.socialHandles?.youtube || creator.socialHandles?.tiktok || 'unknown',
          avatar: creator.user?.profilePicture || '',
          bio: creator.user?.bio || 'No bio available',
          location: `${creator.city || ''}, ${creator.region || ''}, ${creator.country || ''}`.replace(/^,\s*|,\s*$/g, '') || 'Location not specified',
          languages: creator.languages || ['English'],
          categories: creator.categories || ['General'],
          platforms: {
            ...(creator.socialHandles?.instagram && creator.followers?.instagram ? {
              instagram: {
                followers: creator.followers.instagram || 0,
                engagement: parseFloat(creator.engagement) || 0,
                verified: creator.verified || false
              }
            } : {}),
            ...(creator.socialHandles?.youtube && creator.followers?.youtube ? {
              youtube: {
                subscribers: creator.followers.youtube || 0,
                views: 0,
                verified: creator.verified || false
              }
            } : {}),
            ...(creator.socialHandles?.tiktok && creator.followers?.tiktok ? {
              tiktok: {
                followers: creator.followers.tiktok || 0,
                likes: 0,
                verified: creator.verified || false
              }
            } : {})
          },
          priceRange: {
            min: creator.priceRange?.min || 0,
            max: creator.priceRange?.max || 0
          },
          averagePrice: parseFloat(creator.averagePrice) || 0,
          rating: parseFloat(creator.rating) || 0,
          totalReviews: creator.totalReviews || 0,
          verified: creator.verified || false,
          fakeFollowerScore: (1 - parseFloat(creator.fakeScore || 0)) * 100, // Convert to percentage
          responseRate: 85, // Default since not in API
          averageResponseTime: 2, // Default since not in API
          completedCampaigns: creator.completedCampaigns || 0,
          sampleContent: creator.portfolio || []
        }));
        
        setInfluencers(mappedInfluencers);
        } else {
        setInfluencers([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Failed to load influencers');
      setInfluencers([]);
    } finally {
      setLoading(false);
    }
  };



  const handleInfluencerSelect = (influencerId: string) => {
    if (selectedInfluencers.includes(influencerId)) {
      setSelectedInfluencers(selectedInfluencers.filter(id => id !== influencerId));
    } else {
      setSelectedInfluencers([...selectedInfluencers, influencerId]);
    }
  };

  const clearFilters = () => {
    setFilters({
      platforms: [],
      followerRange: { min: 0, max: 10000000 },
      engagementRate: { min: 0, max: 100 },
      regions: [],
      languages: [],
      categories: [],
      fakeFollowerScore: { min: 0, max: 100 },
      priceRange: { min: 0, max: 1000000 },
      verified: false,
      responseRate: { min: 0, max: 100 }
    });
  };

  const getTotalFollowers = (influencer: Influencer) => {
    return Object.values(influencer.platforms || {}).reduce((sum, platform) => 
      sum + (platform?.followers || 0), 0
    );
  };

  const getAverageEngagement = (influencer: Influencer) => {
    const platforms = Object.values(influencer.platforms || {}).filter(platform => platform?.engagement);
    if (platforms.length === 0) return 0;
    return platforms.reduce((sum, platform) => sum + (platform?.engagement || 0), 0) / platforms.length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Discover Creators</h1>
              <p className="text-sm text-gray-600 mt-1">
                Find the perfect influencers for your brand campaigns
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadInfluencers}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              {selectedInfluencers.length > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">
                    {selectedInfluencers.length} selected
                  </span>
                  <button className="text-sm text-blue-600 hover:text-blue-800">
                    Compare
                  </button>
                  <button className="text-sm text-blue-600 hover:text-blue-800">
                    Shortlist
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                  placeholder="Search creators by name, username, bio, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>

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

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="relevance">Relevance</option>
                <option value="followers">Followers</option>
                <option value="engagement">Engagement</option>
                <option value="rating">Rating</option>
                <option value="price">Price</option>
                <option value="fakeFollowerScore">Fake Follower Score</option>
              </select>

              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
              </button>

              {/* Filters Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                  showFilters ? 'bg-blue-100 text-blue-600' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Platforms */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Platforms</label>
                    <div className="space-y-2">
                      {['instagram', 'youtube', 'tiktok', 'linkedin'].map((platform) => (
                        <label key={platform} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.platforms.includes(platform)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFilters({ ...filters, platforms: [...filters.platforms, platform] });
                              } else {
                                setFilters({ ...filters, platforms: filters.platforms.filter(p => p !== platform) });
                              }
                            }}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700 capitalize">{platform}</span>
                  </label>
                      ))}
                </div>
                </div>

                {/* Follower Range */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Follower Range</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.followerRange.min}
                        onChange={(e) => setFilters({
                          ...filters,
                          followerRange: { ...filters.followerRange, min: parseInt(e.target.value) || 0 }
                        })}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.followerRange.max}
                        onChange={(e) => setFilters({
                          ...filters,
                          followerRange: { ...filters.followerRange, max: parseInt(e.target.value) || 10000000 }
                        })}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Engagement Rate */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Engagement Rate (%)</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.engagementRate.min}
                        onChange={(e) => setFilters({
                          ...filters,
                          engagementRate: { ...filters.engagementRate, min: parseFloat(e.target.value) || 0 }
                        })}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.engagementRate.max}
                        onChange={(e) => setFilters({
                          ...filters,
                          engagementRate: { ...filters.engagementRate, max: parseFloat(e.target.value) || 100 }
                        })}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                </div>

                {/* Price Range */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (₹)</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.priceRange.min}
                        onChange={(e) => setFilters({
                          ...filters,
                          priceRange: { ...filters.priceRange, min: parseInt(e.target.value) || 0 }
                        })}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.priceRange.max}
                        onChange={(e) => setFilters({
                          ...filters,
                          priceRange: { ...filters.priceRange, max: parseInt(e.target.value) || 1000000 }
                        })}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                </div>
              </div>

                  {/* Categories */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Categories</label>
                    <select
                      multiple
                      value={filters.categories}
                          onChange={(e) => {
                        const selected = Array.from(e.target.selectedOptions, option => option.value);
                        setFilters({ ...filters, categories: selected });
                      }}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
                    >
                      <option value="fashion">Fashion & Beauty</option>
                      <option value="technology">Technology</option>
                      <option value="food">Food & Beverage</option>
                      <option value="travel">Travel</option>
                      <option value="fitness">Fitness & Health</option>
                      <option value="lifestyle">Lifestyle</option>
                      <option value="education">Education</option>
                      <option value="business">Business</option>
                    </select>
                </div>

                  {/* Verified Only */}
                <div>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.verified}
                        onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Verified creators only</span>
                    </label>
                </div>
              </div>

              {/* Clear Filters */}
                <div className="mt-4 flex justify-end">
                <button
                  onClick={clearFilters}
                    className="text-sm text-gray-600 hover:text-gray-800 flex items-center"
                >
                    <X className="h-4 w-4 mr-1" />
                    Clear all filters
                </button>
              </div>
            </div>
          )}
        </div>
        </Card>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Searching for creators...</p>
          </div>
        ) : (
          <>
            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {influencers.length} creators found
              </p>
              <button className="text-sm text-blue-600 hover:text-blue-800 flex items-center">
                <Download className="h-4 w-4 mr-1" />
                Export Results
              </button>
            </div>

            {/* Influencers Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {influencers.map((influencer) => (
                  <Card key={influencer.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-12 w-12">
                            <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                              <span className="text-lg font-medium text-gray-700">
                                {(influencer.name || 'U').charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div className="ml-3">
                            <div className="flex items-center">
                              <h3 className="text-sm font-medium text-gray-900">{influencer.name || 'Unknown Creator'}</h3>
                              {influencer.verified && (
                                <CheckCircle className="h-4 w-4 text-blue-500 ml-1" />
                              )}
                            </div>
                            <p className="text-sm text-gray-500">@{influencer.username || 'unknown'}</p>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={selectedInfluencers.includes(influencer.id)}
                          onChange={() => handleInfluencerSelect(influencer.id)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
          </div>

                      {/* Bio */}
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{influencer.bio || 'No bio available'}</p>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-lg font-semibold text-gray-900">
                            {getTotalFollowers(influencer).toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">Followers</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-semibold text-gray-900">
                            {getAverageEngagement(influencer).toFixed(1)}%
                          </div>
                          <div className="text-xs text-gray-500">Engagement</div>
                        </div>
                      </div>

                      {/* Platforms */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {Object.entries(influencer.platforms || {}).map(([platform, data]) => (
                          data && (
                            <span
                              key={platform}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                            >
                              {platform}
                              {data.verified && <CheckCircle className="h-3 w-3 ml-1" />}
                            </span>
                          )
                        ))}
                      </div>

                      {/* Categories */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {(influencer.categories || []).slice(0, 3).map((category) => (
                          <span
                            key={category}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {category}
                          </span>
                        ))}
                        {(influencer.categories || []).length > 3 && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            +{(influencer.categories || []).length - 3}
                          </span>
                        )}
                      </div>

                      {/* Rating and Price */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          <span className="text-sm font-medium text-gray-900">{influencer.rating || 0}</span>
                          <span className="text-sm text-gray-500 ml-1">({influencer.totalReviews || 0})</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            ₹{(influencer.averagePrice || 0).toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">Average price</div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2">
                        <Link
                          href={`/influencer/${influencer.id}/profile`}
                          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium text-center"
                        >
                          View Profile
                        </Link>
                        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
                          <BookmarkPlus className="h-4 w-4 text-gray-600" />
                        </button>
                        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
                          <MessageCircle className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {influencers.map((influencer) => (
                  <Card key={influencer.id} className="hover:shadow-md transition-shadow">
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <input
                            type="checkbox"
                            checked={selectedInfluencers.includes(influencer.id)}
                            onChange={() => handleInfluencerSelect(influencer.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <div className="flex-shrink-0 h-12 w-12">
                            <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                              <span className="text-lg font-medium text-gray-700">
                                {(influencer.name || 'U').charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center">
                              <h3 className="text-lg font-medium text-gray-900">{influencer.name || 'Unknown Creator'}</h3>
                              {influencer.verified && (
                                <CheckCircle className="h-4 w-4 text-blue-500 ml-1" />
                              )}
                            </div>
                            <p className="text-sm text-gray-500">@{influencer.username || 'unknown'}</p>
                            <p className="text-sm text-gray-600 mt-1">{influencer.bio || 'No bio available'}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <div className="text-lg font-semibold text-gray-900">
                              {getTotalFollowers(influencer).toLocaleString()}
                            </div>
                            <div className="text-sm text-gray-500">Followers</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-gray-900">
                              {getAverageEngagement(influencer).toFixed(1)}%
                            </div>
                            <div className="text-sm text-gray-500">Engagement</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-gray-900">
                              ₹{(influencer.averagePrice || 0).toLocaleString()}
                            </div>
                            <div className="text-sm text-gray-500">Average Price</div>
          </div>
                          <div className="flex items-center space-x-2">
                            <Link
                              href={`/influencer/${influencer.id}/profile`}
                              className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
                            >
                              View Profile
                            </Link>
                            <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
                              <BookmarkPlus className="h-4 w-4 text-gray-600" />
                            </button>
                            <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
                              <MessageCircle className="h-4 w-4 text-gray-600" />
              </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          )}

          {/* No Results */}
          {influencers.length === 0 && !loading && (
            <div className="text-center py-12">
                <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No creators found</h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search criteria or filters to find more creators.
                </p>
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
