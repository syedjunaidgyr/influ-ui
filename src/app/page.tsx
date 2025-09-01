'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Search, 
  TrendingUp, 
  Users, 
  Star, 
  Shield, 
  Zap,
  Instagram,
  Youtube,
  Play
} from 'lucide-react';

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: Search,
      title: 'Smart Discovery',
      description: 'AI-powered matching to find the perfect influencers for your brand',
    },
    {
      icon: TrendingUp,
      title: 'Performance Analytics',
      description: 'Track campaign ROI and influencer performance in real-time',
    },
    {
      icon: Users,
      title: 'Verified Creators',
      description: 'Access to thousands of verified influencers across all platforms',
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: 'Escrow-based payment system with milestone tracking',
    },
    {
      icon: Zap,
      title: 'Quick Campaigns',
      description: 'Launch campaigns in minutes with our streamlined workflow',
    },
    {
      icon: Star,
      title: 'Quality Assurance',
      description: 'Built-in review and revision system for content quality',
    },
  ];

  const platforms = [
    { name: 'Instagram', icon: Instagram, color: 'from-pink-500 to-purple-600' },
    { name: 'YouTube', icon: Youtube, color: 'from-red-500 to-red-600' },
    { name: 'TikTok', icon: Play, color: 'from-blue-500 to-cyan-500' },
  ];

  const stats = [
    { number: '10K+', label: 'Active Influencers' },
    { number: '500+', label: 'Brands' },
    { number: '₹50M+', label: 'Campaign Value' },
    { number: '95%', label: 'Success Rate' },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Marketing Director',
      company: 'Fashion Forward',
      content: 'Influ has transformed our influencer marketing. We&apos;ve seen a 300% increase in engagement!',
      rating: 5,
    },
    {
      name: 'Rahul Mehta',
      role: 'Founder',
      company: 'TechStart India',
      content: 'The platform is incredibly intuitive and the influencer quality is outstanding.',
      rating: 5,
    },
    {
      name: 'Anjali Patel',
      role: 'Content Creator',
      company: 'Lifestyle Blogger',
      content: 'As an influencer, I love how easy it is to connect with brands and manage campaigns.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-50 via-white to-orange-50 py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              Connect with{' '}
              <span className="gradient-text">
                Top Influencers
              </span>
              <br />
              Launch Successful Campaigns
            </h1>
            <p className="text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              India&apos;s leading influencer marketing platform. Discover authentic creators, 
              launch campaigns, and drive real results for your brand.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/auth/signup"
                className="btn btn-primary px-12 py-5 text-xl font-semibold"
              >
                Get Started Free
              </Link>
              <Link
                href="/discover"
                className="btn btn-outline px-12 py-5 text-xl font-semibold"
              >
                Explore Influencers
              </Link>
            </div>
          </div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-80 h-80 bg-teal-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-teal-50/20 to-orange-50/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Why Choose InfluUI?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We&apos;ve built the most comprehensive influencer marketing platform 
              to help brands and creators succeed together.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div key={index} className="card-elevated p-10 text-center group">
                <div className={`w-20 h-20 bg-gradient-to-br ${feature.icon === Search ? 'from-teal-100 to-teal-200' : 
                  feature.icon === TrendingUp ? 'from-green-100 to-green-200' :
                  feature.icon === Users ? 'from-purple-100 to-purple-200' :
                  feature.icon === Shield ? 'from-blue-100 to-blue-200' :
                  feature.icon === Zap ? 'from-orange-100 to-orange-200' :
                  'from-pink-100 to-pink-200'} rounded-2xl flex items-center justify-center mb-8 mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  <feature.icon className={`h-10 w-10 ${feature.icon === Search ? 'text-teal-700' : 
                    feature.icon === TrendingUp ? 'text-green-700' :
                    feature.icon === Users ? 'text-purple-700' :
                    feature.icon === Shield ? 'text-blue-700' :
                    feature.icon === Zap ? 'text-orange-700' :
                    'text-pink-700'}`} />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              All Major Platforms Supported
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connect with influencers across Instagram, YouTube, TikTok, and more
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {platforms.map((platform, index) => (
              <div key={index} className="text-center">
                <div className={`w-20 h-20 bg-gradient-to-r ${platform.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <platform.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{platform.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started with influencer marketing in just three simple steps
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Discover</h3>
              <p className="text-gray-600">
                Search and filter through thousands of verified influencers 
                based on your campaign requirements
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Connect</h3>
              <p className="text-gray-600">
                Reach out to influencers, discuss campaign details, 
                and negotiate terms through our secure messaging system
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Launch</h3>
              <p className="text-gray-600">
                Launch your campaign, track performance, and manage 
                payments all in one place
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied brands and influencers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">&quot;{testimonial.content}&quot;</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role} at {testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-orange-600">
        <div className="max-w-4xl mx-auto text-center px-6 sm:px-8 lg:px-10">
          <h2 className="text-5xl font-bold text-white mb-8">
            Ready to Get Started?
          </h2>
          <p className="text-2xl text-teal-100 mb-12 leading-relaxed">
            Join thousands of brands and influencers who are already 
            using InfluUI to grow their business
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/auth/signup"
              className="px-12 py-5 bg-white text-teal-600 rounded-2xl font-semibold text-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
            >
              Start Free Trial
            </Link>
            <Link
              href="/discover"
              className="px-12 py-5 border-2 border-white text-white rounded-2xl font-semibold text-xl hover:bg-white hover:text-teal-600 transition-all"
            >
              Explore Platform
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-600 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">I</span>
                </div>
                <span className="text-2xl font-bold gradient-text">InfluUI</span>
              </div>
              <p className="text-gray-400">
                India&apos;s leading influencer marketing platform connecting 
                brands with authentic creators.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/discover" className="hover:text-white transition-colors">Discover</Link></li>
                <li><Link href="/campaigns" className="hover:text-white transition-colors">Campaigns</Link></li>
                <li><Link href="/analytics" className="hover:text-white transition-colors">Analytics</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="/status" className="hover:text-white transition-colors">Status</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Influ. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
