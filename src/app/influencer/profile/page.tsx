'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/index';
import { Card, SocialMediaIntegration } from '@/components/ui';
import { 
  User, 
  Instagram, 
  Youtube, 
  Twitter, 
  Linkedin, 
  MapPin, 
  Globe, 
  Camera,
  Edit,
  Save,
  X,
  Plus,
  Trash2,
  Star,
  TrendingUp,
  Users,
  Link as LinkIcon
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface InfluencerProfile {
  id: string;
  name: string;
  email: string;
  bio: string;
  location: string;
  languages: string[];
  categories: string[];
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
  profilePicture?: string;
}

export default function InfluencerProfilePage() {
  const { user, updateProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState<InfluencerProfile | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    location: '',
    languages: [] as string[],
    categories: [] as string[],
    socialHandles: {
      instagram: '',
      youtube: '',
      tiktok: '',
      linkedin: ''
    },
    priceRange: {
      min: 0,
      max: 0
    }
  });

  useEffect(() => {
    if (user && user.role === 'influencer') {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    setLoading(true);
    try {
      // Load influencer profile data
      const response = await api.users.getCurrentUser();
      if (response.success && response.data) {
        const userData = response.data as any;
        setProfile(userData);
        setFormData({
          name: userData.name || '',
          bio: userData.bio || '',
          location: userData.location || '',
          languages: userData.languages || [],
          categories: userData.categories || [],
          socialHandles: {
            instagram: userData.socialHandles?.instagram || '',
            youtube: userData.socialHandles?.youtube || '',
            tiktok: userData.socialHandles?.tiktok || '',
            linkedin: userData.socialHandles?.linkedin || ''
          },
          priceRange: {
            min: userData.priceRange?.min || 0,
            max: userData.priceRange?.max || 0
          }
        });
      }
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string | number | string[]) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as any),
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile(formData);
      toast.success('Profile updated successfully');
      setEditing(false);
      loadProfile();
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const addLanguage = () => {
    const newLanguage = prompt('Enter language:');
    if (newLanguage && !formData.languages.includes(newLanguage)) {
      setFormData(prev => ({
        ...prev,
        languages: [...prev.languages, newLanguage]
      }));
    }
  };

  const removeLanguage = (language: string) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.filter(lang => lang !== language)
    }));
  };

  const addCategory = () => {
    const newCategory = prompt('Enter category:');
    if (newCategory && !formData.categories.includes(newCategory)) {
      setFormData(prev => ({
        ...prev,
        categories: [...prev.categories, newCategory]
      }));
    }
  };

  const removeCategory = (category: string) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.filter(cat => cat !== category)
    }));
  };

  if (!user || user.role !== 'influencer') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <User className="h-16 w-16 text-red-500 mx-auto mb-4" />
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
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Influencer Profile</h1>
            <p className="text-gray-600 mt-2">
              Manage your profile and showcase your content
            </p>
          </div>
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                onClick={() => {
                  setEditing(false);
                  loadProfile();
                }}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  {profile?.profilePicture ? (
                    <img
                      src={profile.profilePicture}
                      alt={profile.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-white text-2xl font-bold">
                      {profile?.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{profile?.name}</h2>
                {profile?.verified && (
                  <div className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full mb-3">
                    <Star className="h-3 w-3 mr-1" />
                    Verified
                  </div>
                )}
                <p className="text-gray-600 text-sm mb-4">{profile?.bio}</p>
                
                <div className="space-y-3 text-left">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{profile?.city}, {profile?.region}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Globe className="h-4 w-4 mr-2" />
                    <span>{profile?.languages?.join(', ') || 'No languages specified'}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Stats */}
            <Card className="p-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Followers</span>
                  <span className="font-semibold text-gray-900">
                    {Object.values(profile?.followers || {}).reduce((sum, count) => sum + (count || 0), 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Engagement Rate</span>
                  <span className="font-semibold text-gray-900">{profile?.engagement || 0}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Average Price</span>
                  <span className="font-semibold text-gray-900">₹{profile?.averagePrice?.toLocaleString() || '0'}</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2">
            <Card className="p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  {editing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profile?.name}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                  {editing ? (
                    <textarea
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profile?.bio || 'No bio added'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  {editing ? (
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profile?.location || 'No location specified'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  {editing ? (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={formData.priceRange.min}
                        onChange={(e) => handleInputChange('priceRange.min', Number(e.target.value))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={formData.priceRange.max}
                        onChange={(e) => handleInputChange('priceRange.max', Number(e.target.value))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>
                  ) : (
                    <p className="text-gray-900">
                      ₹{profile?.priceRange?.min?.toLocaleString() || '0'} - ₹{profile?.priceRange?.max?.toLocaleString() || '0'}
                    </p>
                  )}
                </div>
              </div>
            </Card>

            {/* Social Media Handles */}
            <Card className="p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Social Media</h3>
                {!editing && (
                  <button
                    onClick={() => {
                      // Scroll to social media integration section
                      document.getElementById('social-integration')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center px-3 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <LinkIcon className="h-4 w-4 mr-2" />
                    Connect Accounts
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(formData.socialHandles).map(([platform, handle]) => (
                  <div key={platform}>
                    <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                      {platform}
                    </label>
                    {editing ? (
                      <input
                        type="text"
                        value={handle}
                        onChange={(e) => handleInputChange(`socialHandles.${platform}`, e.target.value)}
                        placeholder={`@username`}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                    ) : (
                      <div className="flex items-center">
                        {platform === 'instagram' && <Instagram className="h-4 w-4 text-pink-600 mr-2" />}
                        {platform === 'youtube' && <Youtube className="h-4 w-4 text-red-600 mr-2" />}
                        {platform === 'twitter' && <Twitter className="h-4 w-4 text-blue-600 mr-2" />}
                        {platform === 'linkedin' && <Linkedin className="h-4 w-4 text-blue-700 mr-2" />}
                        <span className="text-gray-900">{handle || 'Not specified'}</span>
                        {handle && profile?.followers?.[platform as keyof typeof profile.followers] && (
                          <span className="ml-2 text-sm text-gray-500">
                            ({profile.followers[platform as keyof typeof profile.followers]?.toLocaleString()} followers)
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Categories & Languages */}
            <Card className="p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">Content Categories</h3>
                    {editing && (
                      <button
                        onClick={addCategory}
                        className="text-purple-600 hover:text-purple-700 text-sm"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.categories.map((category) => (
                      <span key={category} className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                        {category}
                        {editing && (
                          <button
                            onClick={() => removeCategory(category)}
                            className="ml-2 text-purple-600 hover:text-purple-700"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </span>
                    ))}
                    {formData.categories.length === 0 && (
                      <p className="text-gray-500 text-sm">No categories added</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">Languages</h3>
                    {editing && (
                      <button
                        onClick={addLanguage}
                        className="text-purple-600 hover:text-purple-700 text-sm"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.languages.map((language) => (
                      <span key={language} className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                        {language}
                        {editing && (
                          <button
                            onClick={() => removeLanguage(language)}
                            className="ml-2 text-blue-600 hover:text-blue-700"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </span>
                    ))}
                    {formData.languages.length === 0 && (
                      <p className="text-gray-500 text-sm">No languages specified</p>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            {/* Social Media Integration */}
            <Card className="p-6 mb-6" id="social-integration">
              <SocialMediaIntegration />
            </Card>

            {/* Portfolio */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio</h3>
              <div className="text-center py-8 text-gray-500">
                <Camera className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Portfolio feature coming soon</p>
                <p className="text-sm">You&apos;ll be able to showcase your best content here</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
