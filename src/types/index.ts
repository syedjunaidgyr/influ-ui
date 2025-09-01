export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'brand' | 'influencer' | 'agency' | 'admin';
  bio?: string;
  location?: string;
  languages?: string[];
  categories?: string[];
  isVerified: boolean;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  kycStatus?: 'pending' | 'approved' | 'rejected';
  status?: 'active' | 'suspended' | 'pending';
  profilePicture?: string;
  socialProvider?: string;
  socialToken?: string;
  settings?: Record<string, unknown>;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InfluencerProfile extends User {
  socialHandles: {
    instagram?: string;
    youtube?: string;
    tiktok?: string;
    linkedin?: string;
  };
  followers: {
    instagram?: number;
    youtube?: number;
    tiktok?: number;
    linkedin?: number;
  };
  engagement: number;
  priceRange: {
    min: number;
    max: number;
  };
  averagePrice: number;
  city: string;
  region: string;
  country: string;
  verified: boolean;
}

export interface Package {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  deliverables: string[];
  revisionsAllowed: number;
  deliveryTime: number;
  category: string;
  tags: string[];
  influencerId: string;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  brief: string;
  platforms: string[];
  deliverables: string[];
  budgetMin: number;
  budgetMax: number;
  currency: string;
  startDate: string;
  endDate: string;
  targetAudience: {
    age: string;
    gender: string;
    interests: string[];
  };
  language: string;
  city: string;
  region: string;
  country: string;
  tags: string[];
  status: 'draft' | 'active' | 'paused' | 'completed' | 'cancelled';
  brandId: string;
  isPublic?: boolean;
  isInviteOnly?: boolean;
  maxInfluencers?: number;
  currentInfluencers?: number;
  requirements?: string[];
  attachments?: string[];
  metrics?: Record<string, unknown>;
  publishedAt?: string;
  brand?: {
    id: string;
    name: string;
    profilePicture?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Proposal {
  id: string;
  campaignId: string;
  influencerId: string;
  packageId?: string;
  price: number;
  message: string;
  timeline: number;
  deliverables: string[];
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

export interface Order {
  id: string;
  campaignId: string;
  influencerId: string;
  packageId: string;
  price: number;
  status: 'pending' | 'paid' | 'in_progress' | 'delivered' | 'approved' | 'cancelled';
  milestones: Array<{
    title: string;
    amount: number;
    dueDate: string;
    status: 'pending' | 'completed';
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface Chat {
  id: string;
  participants: string[];
  lastMessage?: {
    content: string;
    senderId: string;
    timestamp: string;
    type: 'text' | 'file' | 'image';
  };
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  type: 'text' | 'file' | 'image';
  attachments?: Array<{
    url: string;
    type: string;
    name: string;
  }>;
  createdAt: string;
}

export interface Review {
  id: string;
  orderId: string;
  rating: number;
  comment: string;
  tags: string[];
  createdAt: string;
}

export interface Dispute {
  id: string;
  orderId: string;
  raisedBy: string;
  reason: string;
  description: string;
  evidence: string[];
  status: 'open' | 'under_review' | 'resolved';
  resolution?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Analytics {
  influencer: {
    id: string;
    name: string;
    verified: boolean;
  };
  period: {
    startDate: string;
    endDate: string;
  };
  overview: {
    totalFollowers: number;
    totalEngagement: number;
    totalPosts: number;
    totalReach: number;
    totalImpressions: number;
  };
  platformBreakdown: {
    instagram: {
      followers: number;
      engagement: number;
      posts: number;
    };
    youtube: {
      subscribers: number;
      views: number;
      videos: number;
    };
    tiktok: {
      followers: number;
      likes: number;
      videos: number;
    };
  };
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Language {
  id: string;
  name: string;
  code: string;
}

export interface City {
  id: string;
  name: string;
  region: string;
  country: string;
}

export interface Platform {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  features: string[];
  maxCampaigns: number;
  maxInfluencers: number;
  analytics: boolean;
  priority: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  minOrderAmount: number;
  applicablePlans: string[];
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'bank_transfer';
  last4?: string;
  upiId?: string;
  bankName?: string;
  isDefault: boolean;
}

export interface Wallet {
  balance: number;
  currency: string;
  pendingAmount: number;
  totalEarned: number;
  totalWithdrawn: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}

export interface SearchFilters {
  category?: string;
  city?: string;
  region?: string;
  country?: string;
  platforms?: string[];
  followersMin?: number;
  followersMax?: number;
  engagementMin?: number;
  priceMin?: number;
  priceMax?: number;
  verified?: boolean;
  languages?: string[];
}

export interface SearchResult {
  influencers: InfluencerProfile[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
