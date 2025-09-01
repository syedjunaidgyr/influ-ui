'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  ArrowLeft, 
  X, 
  Target, 
  DollarSign,
  Users,
  Hash,
  FileText,
  CheckCircle
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { api } from '@/lib/api/index';

const campaignSchema = z.object({
  title: z.string().min(5, 'Campaign title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  brief: z.string().min(50, 'Brief must be at least 50 characters'),
  platforms: z.array(z.string()).min(1, 'Select at least one platform'),
  deliverables: z.array(z.string()).min(1, 'Select at least one deliverable'),
  budgetMin: z.number().min(1000, 'Minimum budget must be at least ₹1,000'),
  budgetMax: z.number().min(1000, 'Maximum budget must be at least ₹1,000'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  targetAudience: z.object({
    age: z.string().min(1, 'Age range is required'),
    gender: z.string().min(1, 'Gender is required'),
    interests: z.array(z.string()).min(1, 'Select at least one interest'),
  }),
  language: z.string().min(1, 'Language is required'),
  city: z.string().min(1, 'City is required'),
  region: z.string().min(1, 'Region is required'),
  country: z.string().min(1, 'Country is required'),
  tags: z.array(z.string()).min(1, 'Add at least one tag'),
});

type CampaignFormData = z.infer<typeof campaignSchema>;

const CreateCampaignPage: React.FC = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [newInterest, setNewInterest] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CampaignFormData>({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      platforms: [],
      deliverables: [],
      targetAudience: {
        interests: [],
      },
      tags: [],
    },
  });

  const watchedValues = watch();

  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: '📷' },
    { id: 'youtube', name: 'YouTube', icon: '📺' },
    { id: 'tiktok', name: 'TikTok', icon: '🎵' },
    { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
    { id: 'twitter', name: 'Twitter', icon: '🐦' },
  ];

  const deliverables = [
    'Instagram Posts',
    'Instagram Stories',
    'Instagram Reels',
    'YouTube Videos',
    'TikTok Videos',
    'Blog Posts',
    'Product Reviews',
    'Live Streams',
    'Event Coverage',
    'Brand Mentions',
  ];

  const ageRanges = [
    '13-17',
    '18-24',
    '25-34',
    '35-44',
    '45-54',
    '55+',
  ];

  const interests = [
    'Fashion & Beauty',
    'Technology',
    'Food & Travel',
    'Fitness & Health',
    'Education',
    'Entertainment',
    'Business',
    'Sports',
    'Gaming',
    'Lifestyle',
  ];

  const cities = [
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Hyderabad',
    'Chennai',
    'Kolkata',
    'Pune',
    'Ahmedabad',
  ];

  const regions = [
    'Maharashtra',
    'Delhi',
    'Karnataka',
    'Telangana',
    'Tamil Nadu',
    'West Bengal',
    'Gujarat',
    'Uttar Pradesh',
  ];

  const countries = ['India'];

  const addTag = () => {
    if (newTag.trim() && !watchedValues.tags?.includes(newTag.trim())) {
      setValue('tags', [...(watchedValues.tags || []), newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setValue('tags', watchedValues.tags?.filter(tag => tag !== tagToRemove) || []);
  };

  const addInterest = () => {
    if (newInterest.trim() && !watchedValues.targetAudience?.interests?.includes(newInterest.trim())) {
      setValue('targetAudience.interests', [...(watchedValues.targetAudience?.interests || []), newInterest.trim()]);
      setNewInterest('');
    }
  };

  const removeInterest = (interestToRemove: string) => {
    setValue('targetAudience.interests', watchedValues.targetAudience?.interests?.filter(interest => interest !== interestToRemove) || []);
  };

  const togglePlatform = (platformId: string) => {
    const currentPlatforms = watchedValues.platforms || [];
    if (currentPlatforms.includes(platformId)) {
      setValue('platforms', currentPlatforms.filter(p => p !== platformId));
    } else {
      setValue('platforms', [...currentPlatforms, platformId]);
    }
  };

  const toggleDeliverable = (deliverable: string) => {
    const currentDeliverables = watchedValues.deliverables || [];
    if (currentDeliverables.includes(deliverable)) {
      setValue('deliverables', currentDeliverables.filter(d => d !== deliverable));
    } else {
      setValue('deliverables', [...currentDeliverables, deliverable]);
    }
  };

  const onSubmit = async (data: CampaignFormData) => {
    setIsLoading(true);
    try {
      const response = await api.campaigns.createCampaign(data);
      if (response.success) {
        toast.success('Campaign created successfully!');
        router.push(`/campaigns/${response.data.id}`);
      } else {
        toast.error(response.message || 'Failed to create campaign');
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create campaign';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    { number: 1, title: 'Basic Info', icon: FileText },
    { number: 2, title: 'Target Audience', icon: Target },
    { number: 3, title: 'Budget & Timeline', icon: DollarSign },
    { number: 4, title: 'Review & Launch', icon: Users },
  ];

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Campaign Title *
        </label>
        <input
          {...register('title')}
          type="text"
          placeholder="e.g., Summer Fashion Collection Launch"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Campaign Description *
        </label>
        <textarea
          {...register('description')}
          rows={3}
          placeholder="Brief overview of your campaign goals and objectives"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Detailed Brief *
        </label>
        <textarea
          {...register('brief')}
          rows={6}
          placeholder="Detailed requirements, content guidelines, key messages, and any specific instructions for influencers"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
        {errors.brief && (
          <p className="mt-1 text-sm text-red-600">{errors.brief.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Platforms *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {platforms.map((platform) => (
            <label
              key={platform.id}
              className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                watchedValues.platforms?.includes(platform.id)
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <input
                type="checkbox"
                checked={watchedValues.platforms?.includes(platform.id)}
                onChange={() => togglePlatform(platform.id)}
                className="sr-only"
              />
              <span className="text-2xl mr-2">{platform.icon}</span>
              <span className="text-sm font-medium">{platform.name}</span>
            </label>
          ))}
        </div>
        {errors.platforms && (
          <p className="mt-1 text-sm text-red-600">{errors.platforms.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Deliverables *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {deliverables.map((deliverable) => (
            <label
              key={deliverable}
              className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                watchedValues.deliverables?.includes(deliverable)
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <input
                type="checkbox"
                checked={watchedValues.deliverables?.includes(deliverable)}
                onChange={() => toggleDeliverable(deliverable)}
                className="sr-only"
              />
              <span className="text-sm font-medium">{deliverable}</span>
            </label>
          ))}
        </div>
        {errors.deliverables && (
          <p className="mt-1 text-sm text-red-600">{errors.deliverables.message}</p>
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age Range *
          </label>
          <select
            {...register('targetAudience.age')}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="">Select age range</option>
            {ageRanges.map((age) => (
              <option key={age} value={age}>{age}</option>
            ))}
          </select>
          {errors.targetAudience?.age && (
            <p className="mt-1 text-sm text-red-600">{errors.targetAudience.age.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender *
          </label>
          <select
            {...register('targetAudience.gender')}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="all">All</option>
          </select>
          {errors.targetAudience?.gender && (
            <p className="mt-1 text-sm text-red-600">{errors.targetAudience.gender.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Interests *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
          {interests.map((interest) => (
            <label
              key={interest}
              className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                watchedValues.targetAudience?.interests?.includes(interest)
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <input
                type="checkbox"
                checked={watchedValues.targetAudience?.interests?.includes(interest)}
                onChange={() => {
                  const currentInterests = watchedValues.targetAudience?.interests || [];
                  if (currentInterests.includes(interest)) {
                    setValue('targetAudience.interests', currentInterests.filter(i => i !== interest));
                  } else {
                    setValue('targetAudience.interests', [...currentInterests, interest]);
                  }
                }}
                className="sr-only"
              />
              <span className="text-sm font-medium">{interest}</span>
            </label>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newInterest}
            onChange={(e) => setNewInterest(e.target.value)}
            placeholder="Add custom interest"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          <button
            type="button"
            onClick={addInterest}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Add
          </button>
        </div>
        {watchedValues.targetAudience?.interests && watchedValues.targetAudience.interests.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {watchedValues.targetAudience.interests.map((interest) => (
              <span
                key={interest}
                className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full"
              >
                {interest}
                <button
                  type="button"
                  onClick={() => removeInterest(interest)}
                  className="ml-2 text-purple-600 hover:text-purple-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </span>
            ))}
          </div>
        )}
        {errors.targetAudience?.interests && (
          <p className="mt-1 text-sm text-red-600">{errors.targetAudience.interests.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City *
          </label>
          <select
            {...register('city')}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="">Select city</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          {errors.city && (
            <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Region *
          </label>
          <select
            {...register('region')}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="">Select region</option>
            {regions.map((region) => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>
          {errors.region && (
            <p className="mt-1 text-sm text-red-600">{errors.region.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country *
          </label>
          <select
            {...register('country')}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="">Select country</option>
            {countries.map((country) => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
          {errors.country && (
            <p className="mt-1 text-sm text-red-600">{errors.country.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Language *
        </label>
        <select
          {...register('language')}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        >
          <option value="">Select language</option>
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Marathi">Marathi</option>
          <option value="Gujarati">Gujarati</option>
          <option value="Tamil">Tamil</option>
          <option value="Telugu">Telugu</option>
          <option value="Kannada">Kannada</option>
          <option value="Malayalam">Malayalam</option>
        </select>
        {errors.language && (
          <p className="mt-1 text-sm text-red-600">{errors.language.message}</p>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Minimum Budget (₹) *
          </label>
          <input
            {...register('budgetMin', { valueAsNumber: true })}
            type="number"
            min="1000"
            step="1000"
            placeholder="5000"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          {errors.budgetMin && (
            <p className="mt-1 text-sm text-red-600">{errors.budgetMin.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Maximum Budget (₹) *
          </label>
          <input
            {...register('budgetMax', { valueAsNumber: true })}
            type="number"
            min="1000"
            step="1000"
            placeholder="25000"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          {errors.budgetMax && (
            <p className="mt-1 text-sm text-red-600">{errors.budgetMax.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date *
          </label>
          <input
            {...register('startDate')}
            type="date"
            min={new Date().toISOString().split('T')[0]}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          {errors.startDate && (
            <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Date *
          </label>
          <input
            {...register('endDate')}
            type="date"
            min={watchedValues.startDate || new Date().toISOString().split('T')[0]}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          {errors.endDate && (
            <p className="mt-1 text-sm text-red-600">{errors.endDate.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Campaign Tags *
        </label>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder="Add campaign tag"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          <button
            type="button"
            onClick={addTag}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Add
          </button>
        </div>
        {watchedValues.tags && watchedValues.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {watchedValues.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full"
              >
                <Hash className="h-4 w-4 mr-1" />
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-2 text-purple-600 hover:text-purple-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </span>
            ))}
          </div>
        )}
        {errors.tags && (
          <p className="mt-1 text-sm text-red-600">{errors.tags.message}</p>
        )}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Basic Information</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p><span className="font-medium">Title:</span> {watchedValues.title}</p>
              <p><span className="font-medium">Platforms:</span> {watchedValues.platforms?.join(', ')}</p>
              <p><span className="font-medium">Deliverables:</span> {watchedValues.deliverables?.join(', ')}</p>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Target Audience</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p><span className="font-medium">Age:</span> {watchedValues.targetAudience?.age}</p>
              <p><span className="font-medium">Gender:</span> {watchedValues.targetAudience?.gender}</p>
              <p><span className="font-medium">Location:</span> {watchedValues.city}, {watchedValues.region}</p>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-900">Budget Range:</span>
            <span className="text-lg font-semibold text-purple-600">
              ₹{watchedValues.budgetMin?.toLocaleString()} - ₹{watchedValues.budgetMax?.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-center mt-2">
            <span className="font-medium text-gray-900">Duration:</span>
            <span className="text-gray-600">
              {watchedValues.startDate} to {watchedValues.endDate}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Ready to launch?</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Your campaign will be visible to influencers once you launch it. 
                You can edit the campaign details at any time before influencers start applying.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return watchedValues.title && watchedValues.description && watchedValues.brief && 
               watchedValues.platforms && watchedValues.platforms.length > 0 && 
               watchedValues.deliverables && watchedValues.deliverables.length > 0;
      case 2:
        return watchedValues.targetAudience?.age && watchedValues.targetAudience?.gender && 
               watchedValues.targetAudience?.interests && watchedValues.targetAudience.interests.length > 0 &&
               watchedValues.city && watchedValues.region && watchedValues.country && watchedValues.language;
      case 3:
        return watchedValues.budgetMin && watchedValues.budgetMax && 
               watchedValues.startDate && watchedValues.endDate &&
               watchedValues.tags && watchedValues.tags.length > 0;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (canProceed() && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/campaigns"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Campaigns
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Create New Campaign</h1>
          <p className="text-gray-600 mt-2">
            Launch a new influencer marketing campaign in just a few steps
          </p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.number
                    ? 'border-purple-500 bg-purple-500 text-white'
                    : 'border-gray-300 text-gray-400'
                }`}>
                  {currentStep > step.number ? (
                    <CheckCircle className="h-6 w-6" />
                  ) : (
                    <span className="text-sm font-semibold">{step.number}</span>
                  )}
                </div>
                <div className="ml-3">
                  <div className={`text-sm font-medium ${
                    currentStep >= step.number ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.number ? 'bg-purple-500' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <form onSubmit={handleSubmit(onSubmit)}>
            {renderCurrentStep()}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading || !canProceed()}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                >
                  {isLoading ? 'Creating Campaign...' : 'Launch Campaign'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateCampaignPage;
