'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card, SocialMediaIntegration } from '@/components/ui';
import { 
  ArrowLeft,
  Star,
  Users,
  Heart,
  Eye,
  MapPin,
  Globe,
  Award,
  CheckCircle,
  Clock,
  Calendar,
  DollarSign,
  MessageCircle,
  Phone,
  Mail,
  ExternalLink,
  Download,
  Share2,
  Bookmark,
  BookmarkPlus,
  ThumbsUp,
  ThumbsDown,
  Filter,
  MoreVertical,
  Play,
  Image,
  Video,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  Facebook,
  Music,
  TrendingUp,
  BarChart3,
  Target,
  Zap,
  Shield,
  Clock3,
  Plus,
  RefreshCw,
  Link as LinkIcon,
  Settings,
  X
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';

interface InfluencerProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  languages: string[];
  categories: string[];
  platforms: {
    instagram?: { 
      followers: number; 
      engagement: number; 
      verified: boolean;
      posts: number;
      avgLikes: number;
      avgComments: number;
    };
    youtube?: { 
      subscribers: number; 
      views: number; 
      verified: boolean;
      videos: number;
      avgViews: number;
    };
    tiktok?: { 
      followers: number; 
      likes: number; 
      verified: boolean;
      videos: number;
      avgViews: number;
    };
    linkedin?: { 
      followers: number; 
      verified: boolean;
      posts: number;
    };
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
  sampleContent: {
    id: string;
    type: 'image' | 'video';
    url: string;
    caption: string;
    platform: string;
    engagement: number;
    likes: number;
    comments: number;
    date: string;
  }[];
  packages: {
    id: string;
    name: string;
    description: string;
    price: number;
    deliverables: string[];
    timeline: number;
    revisions: number;
    features: string[];
  }[];
  reviews: {
    id: string;
    brandName: string;
    rating: number;
    comment: string;
    date: string;
    campaign: string;
  }[];
  availability: {
    nextAvailable: string;
    responseTime: string;
    workingHours: string;
  };
  contactInfo: {
    email: string;
    phone?: string;
    website?: string;
  };
}

export default function InfluencerProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [influencer, setInfluencer] = useState<InfluencerProfile | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [showContactModal, setShowContactModal] = useState(false);
  


  useEffect(() => {
    if (params.id) {
      loadInfluencerProfile();
    }
  }, [params.id]);

  const loadInfluencerProfile = async () => {
    setLoading(true);
    try {
      // Use the influencers API endpoint
      const response = await api.influencers.getInfluencer(params.id as string);
      if (response.success && response.data) {
        const influencerData = response.data as any;
        
        // Map API response to InfluencerProfile interface - only show real data
        const mappedProfile: InfluencerProfile = {
          id: influencerData.id?.toString() || params.id as string,
          name: influencerData.user?.name || '',
          username: influencerData.socialHandles?.instagram || influencerData.socialHandles?.youtube || influencerData.socialHandles?.tiktok || '',
          avatar: influencerData.user?.profilePicture || '',
          bio: influencerData.user?.bio || '',
          location: [influencerData.city, influencerData.region, influencerData.country].filter(Boolean).join(', '),
          languages: influencerData.languages || [],
          categories: influencerData.categories || [],
          platforms: {
            ...(influencerData.socialHandles?.instagram && influencerData.followers?.instagram ? {
              instagram: {
                followers: influencerData.followers.instagram,
                engagement: parseFloat(influencerData.engagement) || 0,
                verified: influencerData.verified || false,
                posts: 0,
                avgLikes: 0,
                avgComments: 0
              }
            } : {}),
            ...(influencerData.socialHandles?.youtube && influencerData.followers?.youtube ? {
              youtube: {
                subscribers: influencerData.followers.youtube,
                views: 0,
                verified: influencerData.verified || false,
                videos: 0,
                avgViews: 0
              }
            } : {}),
            ...(influencerData.socialHandles?.tiktok && influencerData.followers?.tiktok ? {
              tiktok: {
                followers: influencerData.followers.tiktok,
                likes: 0,
                verified: influencerData.verified || false,
                videos: 0,
                avgViews: 0
              }
            } : {})
          },
          priceRange: {
            min: influencerData.priceRange?.min || 0,
            max: influencerData.priceRange?.max || 0
          },
          averagePrice: parseFloat(influencerData.averagePrice) || 0,
          rating: parseFloat(influencerData.rating) || 0,
          totalReviews: influencerData.totalReviews || 0,
          verified: influencerData.verified || false,
          fakeFollowerScore: Math.max(0, (1 - parseFloat(influencerData.fakeScore || 0)) * 100),
          responseRate: 0, // Not available in API
          averageResponseTime: 0, // Not available in API
          completedCampaigns: influencerData.completedCampaigns || 0,
          sampleContent: (influencerData.portfolio || []).map((item: any, index: number) => ({
            id: item.id?.toString() || index.toString(),
            type: item.type || 'image',
            url: item.url || '',
            caption: item.caption || '',
            platform: item.platform || 'instagram',
            engagement: parseFloat(item.engagement) || 0,
            likes: item.likes || 0,
            comments: item.comments || 0,
            date: item.createdAt || new Date().toISOString()
          })),
          packages: (influencerData.packages || []).map((pkg: any) => ({
            id: pkg.id?.toString() || '',
            name: pkg.title || '',
            description: pkg.description || '',
            price: parseFloat(pkg.price) || 0,
            deliverables: pkg.deliverables || [],
            timeline: pkg.deliveryTime || 0,
            revisions: pkg.revisionsAllowed || 0,
            features: pkg.tags || []
          })),
          reviews: [], // Empty since totalReviews is 0
          availability: {
            nextAvailable: influencerData.availability?.nextAvailable || '',
            responseTime: influencerData.availability?.responseTime || '',
            workingHours: influencerData.availability?.workingHours || ''
          },
          contactInfo: {
            email: influencerData.user?.email || '',
            phone: influencerData.user?.phone || '',
            website: influencerData.user?.website || ''
          }
        };
        
        setInfluencer(mappedProfile);
        
        // Load reviews separately (skip if endpoint doesn't exist)
        // loadInfluencerReviews(params.id as string);
      }
    } catch (error) {
      console.error('Failed to load influencer profile:', error);
      toast.error('Failed to load influencer profile');
    } finally {
      setLoading(false);
    }
  };

  const loadInfluencerReviews = async (influencerId: string) => {
    try {
      // Use the reviews API endpoint from Postman collection
      const response = await api.reviews.getInfluencerReviews(influencerId);
      if (response.success && response.data) {
        const reviewsData = response.data as Record<string, unknown>;
        const reviews = (reviewsData.reviews || reviewsData.data || reviewsData || []).map((review: Record<string, unknown>) => ({
          id: review.id?.toString() || '',
          brandName: review.brandName || review.brand?.name || 'Anonymous',
          rating: review.rating || 0,
          comment: review.comment || review.review || '',
          date: review.createdAt || review.date || new Date().toISOString(),
          campaign: review.campaign?.title || review.campaignTitle || 'Campaign'
        }));
        
        setInfluencer(prev => prev ? { ...prev, reviews } : null);
      }
    } catch (error) {
      console.error('Failed to load reviews:', error);
      // Don't show error toast for reviews, just log it
    }
  };



  const getTotalFollowers = () => {
    if (!influencer) return 0;
    return Object.values(influencer.platforms).reduce((sum, platform) => 
      sum + (platform?.followers || 0), 0
    );
  };

  const getAverageEngagement = () => {
    if (!influencer) return 0;
    const platforms = Object.values(influencer.platforms).filter(platform => platform?.engagement);
    if (platforms.length === 0) return 0;
    return platforms.reduce((sum, platform) => sum + (platform?.engagement || 0), 0) / platforms.length;
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return <Instagram className="h-4 w-4" />;
      case 'youtube': return <Youtube className="h-4 w-4" />;
      case 'tiktok': return <Music className="h-4 w-4" />;
      case 'linkedin': return <Linkedin className="h-4 w-4" />;
      case 'twitter': return <Twitter className="h-4 w-4" />;
      case 'facebook': return <Facebook className="h-4 w-4" />;
      default: return <Globe className="h-4 w-4" />;
    }
  };

  const handleContact = () => {
    if (!user) {
      toast.error('Please login to contact this influencer');
      return;
    }
    setShowContactModal(true);
  };

  const handleOrder = (packageId: string) => {
    if (!user) {
      toast.error('Please login to place an order');
      return;
    }
    setSelectedPackage(packageId);
    // Navigate to order page
    router.push(`/orders/create?influencer=${influencer?.id}&package=${packageId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!influencer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Users className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Influencer Not Found</h2>
          <p className="text-gray-600">The influencer you're looking for doesn't exist.</p>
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
            <div className="flex items-center">
              <button
                onClick={() => router.back()}
                className="mr-4 p-2 text-gray-400 hover:text-gray-600"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{influencer.name}</h1>
                <p className="text-sm text-gray-600">@{influencer.username}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <BookmarkPlus className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <MoreVertical className="h-5 w-5" />
              </button>
                  </div>
              </div>
              </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Overview */}
            <Card>
              <div className="p-6">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-2xl font-medium text-gray-700">
                        {influencer.name.charAt(0)}
                    </span>
                    </div>
                </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h2 className="text-xl font-semibold text-gray-900">{influencer.name}</h2>
                      {influencer.verified && (
                        <CheckCircle className="h-5 w-5 text-blue-500 ml-2" />
                      )}
                      <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Verified
                      </span>
                    </div>
                    {influencer.bio && (
                      <p className="text-gray-600 mb-4">{influencer.bio}</p>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      {influencer.location && (
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {influencer.location}
                        </div>
                      )}
                      {influencer.languages && influencer.languages.length > 0 && (
                        <div className="flex items-center">
                          <Globe className="h-4 w-4 mr-1" />
                          {influencer.languages.join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
            </div>
            </Card>

            {/* Key Metrics */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Key Metrics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">
                      {getTotalFollowers().toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Total Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">
                      {getAverageEngagement().toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">Avg. Engagement</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">
                      {influencer.completedCampaigns}
                </div>
                    <div className="text-sm text-gray-600">Campaigns</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">
                      {influencer.rating}
                </div>
                    <div className="text-sm text-gray-600">Rating</div>
              </div>
            </div>
          </div>
        </Card>

            {/* Platform Stats */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Platform Statistics</h3>
                <div className="space-y-4">
                  {Object.entries(influencer.platforms).map(([platform, data]) => (
                    data && (
                      <div key={platform} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center w-10 h-10 bg-white rounded-lg mr-3">
                            {getPlatformIcon(platform)}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900 capitalize">{platform}</h4>
                            <p className="text-sm text-gray-500">
                              {data.followers?.toLocaleString()} followers
                            </p>
                      </div>
                      </div>
                      <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {data.engagement?.toFixed(1)}% engagement
                          </div>
                          {data.verified && (
                            <CheckCircle className="h-4 w-4 text-blue-500 ml-1" />
                          )}
                        </div>
                      </div>
                    )
                  ))}
                    </div>
              </div>
            </Card>

            {/* Tabs */}
            <Card>
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 px-6">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'packages', label: 'Packages' },
                    { id: 'content', label: 'Sample Content' },
                    { id: 'reviews', label: 'Reviews' },
                    { id: 'analytics', label: 'Analytics' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {influencer.categories && influencer.categories.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Categories</h4>
                        <div className="flex flex-wrap gap-2">
                          {influencer.categories.map((category) => (
                            <span
                              key={category}
                              className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                            >
                              {category}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Performance Metrics</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Fake Follower Score</span>
                            <span className="text-sm font-medium text-green-600">
                              {influencer.fakeFollowerScore.toFixed(1)}%
                            </span>
                          </div>
                          {influencer.responseRate > 0 && (
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Response Rate</span>
                              <span className="text-sm font-medium text-gray-900">
                                {influencer.responseRate}%
                              </span>
                            </div>
                          )}
                          {influencer.averageResponseTime > 0 && (
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Avg Response Time</span>
                              <span className="text-sm font-medium text-gray-900">
                                {influencer.averageResponseTime}h
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {(influencer.availability.nextAvailable || influencer.availability.responseTime || influencer.availability.workingHours) && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Availability</h4>
                          <div className="space-y-3">
                            {influencer.availability.nextAvailable && (
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Next Available</span>
                                <span className="text-sm font-medium text-gray-900">
                                  {influencer.availability.nextAvailable}
                                </span>
                              </div>
                            )}
                            {influencer.availability.responseTime && (
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Response Time</span>
                                <span className="text-sm font-medium text-gray-900">
                                  {influencer.availability.responseTime}
                                </span>
                              </div>
                            )}
                            {influencer.availability.workingHours && (
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Working Hours</span>
                                <span className="text-sm font-medium text-gray-900">
                                  {influencer.availability.workingHours}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Packages Tab */}
                {activeTab === 'packages' && (
                  <div className="space-y-6">
                    {influencer.packages.map((pkg) => (
                      <div key={pkg.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-lg font-medium text-gray-900">{pkg.name}</h4>
                            <p className="text-sm text-gray-600 mt-1">{pkg.description}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-semibold text-gray-900">
                              ₹{pkg.price.toLocaleString()}
                            </div>
                            <div className="text-sm text-gray-500">{pkg.timeline} days delivery</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Deliverables</h5>
                            <ul className="space-y-1">
                              {pkg.deliverables.map((deliverable, index) => (
                                <li key={index} className="flex items-center text-sm text-gray-600">
                                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                  {deliverable}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Features</h5>
                            <ul className="space-y-1">
                              {pkg.features.map((feature, index) => (
                                <li key={index} className="flex items-center text-sm text-gray-600">
                                  <Zap className="h-4 w-4 text-blue-500 mr-2" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{pkg.revisions} revisions included</span>
                            <span>•</span>
                            <span>{pkg.timeline} days timeline</span>
                          </div>
                          <button
                            onClick={() => handleOrder(pkg.id)}
                            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
                          >
                            Order Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                                {/* Sample Content Tab */}
                {activeTab === 'content' && (
                  <div className="space-y-6">
                    {influencer.sampleContent && influencer.sampleContent.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {influencer.sampleContent.map((content) => (
                          <div key={content.id} className="border border-gray-200 rounded-lg overflow-hidden">
                            <div className="aspect-square bg-gray-100 flex items-center justify-center">
                              {content.type === 'video' ? (
                                <Play className="h-8 w-8 text-gray-400" />
                              ) : (
                                <Image className="h-8 w-8 text-gray-400" />
                              )}
                            </div>
                            <div className="p-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-900 capitalize">
                                  {content.platform}
                                </span>
                                <span className="text-sm text-gray-500">
                                  {content.engagement.toFixed(1)}% engagement
                          </span>
                              </div>
                              <p className="text-sm text-gray-600 line-clamp-2">{content.caption}</p>
                              <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
                                <span>{content.likes.toLocaleString()} likes</span>
                                <span>{content.comments.toLocaleString()} comments</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Image className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h4 className="text-lg font-medium text-gray-900 mb-2">No sample content available</h4>
                        <p className="text-gray-500">This creator hasn't uploaded any portfolio content yet.</p>
                      </div>
                    )}
                  </div>
                )}

                                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {influencer.totalReviews > 0 ? (
                      <>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Star className="h-5 w-5 text-yellow-400 mr-2" />
                            <span className="text-lg font-medium text-gray-900">{influencer.rating}</span>
                            <span className="text-sm text-gray-500 ml-1">({influencer.totalReviews} reviews)</span>
                          </div>
                          <button className="text-sm text-blue-600 hover:text-blue-800">
                            Write a Review
                          </button>
                        </div>

                        <div className="space-y-4">
                          {influencer.reviews.map((review) => (
                            <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="font-medium text-gray-900">{review.brandName}</h4>
                                  <p className="text-sm text-gray-500">{review.campaign}</p>
                                </div>
                                <div className="flex items-center">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-4 w-4 ${
                                        i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="text-sm text-gray-600">{review.comment}</p>
                              <div className="flex items-center justify-between mt-3">
                                <span className="text-xs text-gray-500">{review.date}</span>
                                <div className="flex items-center space-x-2">
                                  <button className="text-xs text-gray-500 hover:text-green-600">
                                    <ThumbsUp className="h-3 w-3" />
                                  </button>
                                  <button className="text-xs text-gray-500 hover:text-red-600">
                                    <ThumbsDown className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-12">
                        <Star className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h4 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h4>
                        <p className="text-gray-500">This creator hasn't received any reviews from brands yet.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Analytics Tab */}
                {activeTab === 'analytics' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <div className="text-2xl font-semibold text-gray-900">+15.3%</div>
                        <div className="text-sm text-gray-600">Growth Rate</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <BarChart3 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                        <div className="text-2xl font-semibold text-gray-900">98.2%</div>
                        <div className="text-sm text-gray-600">Completion Rate</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                        <div className="text-2xl font-semibold text-gray-900">4.8</div>
                        <div className="text-sm text-gray-600">Avg. Rating</div>
                      </div>
                      </div>
                      
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-4">Performance Over Time</h4>
                      <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
                        <span className="text-gray-500">Chart placeholder</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact CTA */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Get in Touch</h3>
                <div className="space-y-3">
                  <button
                    onClick={handleContact}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
                  >
                    Contact Influencer
                  </button>
                  <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-50 transition-colors font-medium">
                    Request Proposal
                  </button>
                </div>
                
                {(influencer.contactInfo.email || influencer.contactInfo.phone || influencer.contactInfo.website) && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Contact Information</h4>
                    <div className="space-y-2">
                      {influencer.contactInfo.email && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Mail className="h-4 w-4 mr-2" />
                          {influencer.contactInfo.email}
                        </div>
                      )}
                      {influencer.contactInfo.phone && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Phone className="h-4 w-4 mr-2" />
                          {influencer.contactInfo.phone}
                        </div>
                      )}
                      {influencer.contactInfo.website && (
                        <div className="flex items-center text-sm text-gray-600">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          <a href={influencer.contactInfo.website} className="text-blue-600 hover:text-blue-800">
                            Website
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Starting Price</span>
                    <span className="text-sm font-medium text-gray-900">
                      ₹{influencer.priceRange.min.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Max Price</span>
                    <span className="text-sm font-medium text-gray-900">
                      ₹{influencer.priceRange.max.toLocaleString()}
                    </span>
                </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Response Rate</span>
                    <span className="text-sm font-medium text-gray-900">
                      {influencer.responseRate}%
                    </span>
                    </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Avg Response</span>
                    <span className="text-sm font-medium text-gray-900">
                      {influencer.averageResponseTime}h
                    </span>
                  </div>
                </div>
              </div>
            </Card>

                        {/* Trust Score */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Trust Score</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Fake Follower Score</span>
                    <span className="text-sm font-medium text-green-600">
                      {influencer.fakeFollowerScore}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Verification</span>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Completion Rate</span>
                    <span className="text-sm font-medium text-gray-900">98%</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Social Media Integration */}
            <Card>
              <div className="p-6">
                <SocialMediaIntegration />
              </div>
            </Card>
          </div>
        </div>


      </div>
    </div>
  );
}
