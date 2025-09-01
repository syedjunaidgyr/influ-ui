'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Search, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  MessageCircle,
  TrendingUp,
  Users,
  Briefcase,
  CreditCard,
  Building2,
  BarChart3,
  Target,
  Home
} from 'lucide-react';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setIsUserMenuOpen(false);
  };

  const getNavigation = () => {
    if (!user) return [];
    
    switch (user.role) {
      case 'admin':
        return [
          { name: 'Dashboard', href: '/admin/dashboard', icon: TrendingUp },
          { name: 'Users', href: '/admin/users', icon: Users },
          { name: 'Campaigns', href: '/admin/campaigns', icon: Briefcase },
          { name: 'Reports', href: '/admin/reports', icon: TrendingUp },
        ];
      case 'brand':
        return [
          { name: 'Dashboard', href: '/brand/dashboard', icon: Home },
          { name: 'Campaigns', href: '/brand/campaigns', icon: Target },
          { name: 'Discover', href: '/discover', icon: Search },
          { name: 'Orders', href: '/brand/orders', icon: Briefcase },
          { name: 'Analytics', href: '/brand/analytics', icon: BarChart3 },
          { name: 'Chat', href: '/brand/chat', icon: MessageCircle },
          { name: 'Billing', href: '/brand/billing', icon: CreditCard },
        ];
      case 'agency':
        return [
          { name: 'Dashboard', href: '/agency/dashboard', icon: Home },
          { name: 'Brands', href: '/agency/brands', icon: Building2 },
          { name: 'Team', href: '/agency/team', icon: Users },
          { name: 'Analytics', href: '/agency/analytics', icon: BarChart3 },
          { name: 'Billing', href: '/agency/billing', icon: CreditCard },
        ];
      case 'influencer':
        return [
          { name: 'Dashboard', href: '/influencer/dashboard', icon: TrendingUp },
          { name: 'Profile', href: '/influencer/profile', icon: User },
          { name: 'Discover', href: '/discover', icon: Search },
          { name: 'Orders', href: '/orders', icon: Briefcase },
          { name: 'Analytics', href: '/analytics', icon: TrendingUp },
          { name: 'Chat', href: '/chat', icon: MessageCircle },
          { name: 'Wallet', href: '/wallet', icon: Users },
        ];
      default:
        return [
          { name: 'Dashboard', href: '/dashboard', icon: TrendingUp },
          { name: 'Discover', href: '/discover', icon: Search },
          { name: 'Campaigns', href: '/campaigns', icon: Briefcase },
          { name: 'Orders', href: '/orders', icon: Briefcase },
          { name: 'Analytics', href: '/analytics', icon: TrendingUp },
          { name: 'Chat', href: '/chat', icon: MessageCircle },
          { name: 'Wallet', href: '/wallet', icon: Users },
        ];
    }
  };

  const currentNavigation = getNavigation();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-sm">I</span>
              </div>
              <span className="text-xl font-bold text-gray-900">InfluUI</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {currentNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 hover:bg-blue-50 group"
              >
                <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="hidden md:block relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search influencers..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:placeholder-gray-500 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 text-sm transition-all duration-150"
              />
            </div>

            {/* Notifications */}
            <button className="p-2 text-gray-400 hover:text-gray-500 relative">
              <Bell className="h-6 w-6 text-gray-400" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white"></span>
            </button>

            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-3 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 p-2 hover:bg-gray-50 transition-all duration-150"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center shadow-sm">
                    <span className="text-white font-medium text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden md:block text-gray-700 font-medium">{user.name}</span>
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                    <Link
                      href={
                        user.role === 'influencer' ? '/influencer/profile' :
                        user.role === 'brand' ? '/brand/profile' :
                        user.role === 'agency' ? '/agency/profile' :
                        '/profile'
                      }
                      className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150 mx-1 rounded-md"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <User className="w-4 h-4 mr-3" />
                      Profile
                    </Link>
                    <Link
                      href={
                        user.role === 'brand' ? '/brand/settings' :
                        user.role === 'agency' ? '/agency/settings' :
                        user.role === 'influencer' ? '/influencer/settings' :
                        '/settings'
                      }
                      className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150 mx-1 rounded-md"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <Settings className="w-4 h-4 mr-3" />
                      Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 transition-all duration-200 mx-2 rounded-xl"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/auth/login"
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-gray-500"
            >
              {isMenuOpen ? <X className="h-6 w-6 text-gray-400" /> : <Menu className="h-6 w-6 text-gray-400" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
              {currentNavigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
