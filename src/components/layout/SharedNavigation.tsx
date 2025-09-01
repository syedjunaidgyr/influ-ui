'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import {
  BarChart3,
  Search,
  Target,
  Users,
  Mail,
  MessageCircle,
  CreditCard,
  Settings,
  Star,
  Bookmark,
  Building2,
  FileText,
  Send,
  ShoppingCart,
  Calendar,
  TrendingUp,
  Zap,
  Bell,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Home,
  Plus,
  Eye,
  Filter,
  Download,
  User,
  Wallet,
  Award,
  Camera,
  Link as LinkIcon,
  Heart,
  Share2,
  Menu,
  X
} from 'lucide-react';

interface NavigationItem {
  name: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: NavigationItem[];
  badge?: number;
}

interface SharedNavigationProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function SharedNavigation({ isCollapsed, onToggleCollapse }: SharedNavigationProps) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>(['dashboard']);

  const getNavigationItems = (): NavigationItem[] => {
    if (!user) return [];

    if (user.role === 'brand') {
      return [
        {
          name: 'Dashboard',
          href: '/brand/dashboard',
          icon: Home,
        },
        {
          name: 'Search & Discovery',
          icon: Search,
          children: [
            { name: 'Find Creators', href: '/discover', icon: Users },
            { name: 'Saved Searches', href: '/brand/saved-searches', icon: Bookmark },
            { name: 'Search Alerts', href: '/brand/search-alerts', icon: Bell },
          ],
        },
        {
          name: 'Shortlist & Favorites',
          icon: Star,
          children: [
            { name: 'My Shortlists', href: '/brand/shortlist', icon: Bookmark },
            { name: 'Compare Creators', href: '/brand/compare', icon: BarChart3 },
            { name: 'Favorites', href: '/brand/favorites', icon: Star },
          ],
        },
        {
          name: 'Campaigns',
          icon: Target,
          children: [
            { name: 'All Campaigns', href: '/brand/campaigns', icon: Target },
            { name: 'Create Campaign', href: '/campaigns/create', icon: Plus },
            { name: 'Campaign Board', href: '/brand/campaigns/board', icon: Calendar },
            { name: 'Templates', href: '/brand/campaigns/templates', icon: FileText },
          ],
        },
        {
          name: 'Outreach & CRM',
          icon: Mail,
          children: [
            { name: 'Bulk Outreach', href: '/brand/outreach', icon: Send },
            { name: 'Email Templates', href: '/brand/email-templates', icon: FileText },
            { name: 'Conversations', href: '/brand/chat', icon: MessageCircle },
            { name: 'Contact History', href: '/brand/contact-history', icon: FileText },
          ],
        },
        {
          name: 'Orders & Payments',
          icon: ShoppingCart,
          children: [
            { name: 'All Orders', href: '/brand/orders', icon: ShoppingCart },
            { name: 'Active Projects', href: '/brand/orders/active', icon: Zap },
            { name: 'Order History', href: '/brand/orders/history', icon: FileText },
            { name: 'Escrow & Milestones', href: '/brand/orders/escrow', icon: CreditCard },
          ],
        },
        {
          name: 'Analytics & Reports',
          icon: BarChart3,
          children: [
            { name: 'Campaign Analytics', href: '/brand/analytics', icon: TrendingUp },
            { name: 'ROI Reports', href: '/brand/analytics/roi', icon: BarChart3 },
            { name: 'Audience Insights', href: '/brand/analytics/audience', icon: Users },
            { name: 'UTM Tracking', href: '/brand/analytics/utm', icon: Eye },
          ],
        },
        {
          name: 'Reviews & Ratings',
          icon: Star,
          children: [
            { name: 'Give Reviews', href: '/brand/reviews/give', icon: Star },
            { name: 'Review History', href: '/brand/reviews/history', icon: FileText },
          ],
        },
        {
          name: 'Billing & Subscription',
          icon: CreditCard,
          children: [
            { name: 'Billing Overview', href: '/brand/billing', icon: CreditCard },
            { name: 'Subscription Plans', href: '/brand/billing/subscription', icon: Zap },
            { name: 'Payment Methods', href: '/brand/billing/payment-methods', icon: CreditCard },
            { name: 'Invoices', href: '/brand/billing/invoices', icon: FileText },
            { name: 'Usage Analytics', href: '/brand/billing/usage', icon: BarChart3 },
          ],
        },
        {
          name: 'Agency Management',
          icon: Building2,
          children: [
            { name: 'Agency Dashboard', href: '/agency/dashboard', icon: Home },
            { name: 'Manage Brands', href: '/agency/brands', icon: Building2 },
            { name: 'Team & Roles', href: '/agency/team', icon: Users },
            { name: 'Agency Analytics', href: '/agency/analytics', icon: BarChart3 },
          ],
        },
      ];
    }

    if (user.role === 'influencer') {
      return [
        {
          name: 'Dashboard',
          href: '/influencer/dashboard',
          icon: Home,
        },
        {
          name: 'Profile & Portfolio',
          icon: User,
          children: [
            { name: 'My Profile', href: '/influencer/profile', icon: User },
            { name: 'Portfolio', href: '/influencer/portfolio', icon: Camera },
            { name: 'Social Media', href: '/influencer/social-media', icon: LinkIcon },
            { name: 'Reviews & Ratings', href: '/influencer/reviews', icon: Star },
          ],
        },
        {
          name: 'Campaigns & Discovery',
          icon: Search,
          children: [
            { name: 'Find Campaigns', href: '/discover', icon: Search },
            { name: 'My Applications', href: '/influencer/applications', icon: FileText },
            { name: 'Saved Campaigns', href: '/influencer/saved-campaigns', icon: Bookmark },
            { name: 'Campaign Alerts', href: '/influencer/campaign-alerts', icon: Bell },
          ],
        },
        {
          name: 'Orders & Projects',
          icon: ShoppingCart,
          children: [
            { name: 'Active Orders', href: '/influencer/orders', icon: Zap },
            { name: 'Order History', href: '/influencer/orders/history', icon: FileText },
            { name: 'Milestones', href: '/influencer/orders/milestones', icon: Award },
            { name: 'Deliverables', href: '/influencer/deliverables', icon: Send },
          ],
        },
        {
          name: 'Communication',
          icon: MessageCircle,
          children: [
            { name: 'Messages', href: '/chat', icon: MessageCircle },
            { name: 'Notifications', href: '/influencer/notifications', icon: Bell },
            { name: 'Email Templates', href: '/influencer/email-templates', icon: FileText },
          ],
        },
        {
          name: 'Analytics & Performance',
          icon: BarChart3,
          children: [
            { name: 'Performance Analytics', href: '/analytics', icon: TrendingUp },
            { name: 'Content Analytics', href: '/influencer/analytics/content', icon: Eye },
            { name: 'Audience Insights', href: '/influencer/analytics/audience', icon: Users },
            { name: 'Growth Reports', href: '/influencer/analytics/growth', icon: TrendingUp },
          ],
        },
        {
          name: 'Wallet & Earnings',
          icon: Wallet,
          children: [
            { name: 'Earnings Overview', href: '/wallet', icon: Wallet },
            { name: 'Payment History', href: '/influencer/payments', icon: FileText },
            { name: 'Payout Settings', href: '/influencer/payout-settings', icon: CreditCard },
            { name: 'Tax Documents', href: '/influencer/tax-documents', icon: Download },
          ],
        },
        {
          name: 'Content Management',
          icon: Camera,
          children: [
            { name: 'Content Calendar', href: '/influencer/content/calendar', icon: Calendar },
            { name: 'Content Library', href: '/influencer/content/library', icon: Camera },
            { name: 'Content Analytics', href: '/influencer/content/analytics', icon: BarChart3 },
            { name: 'Content Templates', href: '/influencer/content/templates', icon: FileText },
          ],
        },
        {
          name: 'Brand Relationships',
          icon: Building2,
          children: [
            { name: 'Brand Directory', href: '/influencer/brands', icon: Users },
            { name: 'Collaboration History', href: '/influencer/collaborations', icon: Heart },
            { name: 'Brand Reviews', href: '/influencer/brand-reviews', icon: Star },
            { name: 'Partnerships', href: '/influencer/partnerships', icon: Share2 },
          ],
        },
      ];
    }

    return [];
  };

  const navigation = getNavigationItems();

  const toggleExpanded = (itemName: string) => {
    setExpandedItems(prev => 
      prev.includes(itemName) 
        ? prev.filter(name => name !== itemName)
        : [...prev, itemName]
    );
  };

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  const getActiveColor = () => {
    return user?.role === 'brand' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700';
  };

  const getBrandColor = () => {
    return user?.role === 'brand' ? 'bg-blue-600' : 'bg-purple-600';
  };

  const renderNavigationItem = (item: NavigationItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.name);
    const isItemActive = item.href ? isActive(item.href) : false;

    if (hasChildren) {
      return (
        <div key={item.name}>
          <button
            onClick={() => toggleExpanded(item.name)}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              level === 0 
                ? 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800 ml-4'
            }`}
          >
            <div className="flex items-center">
              <item.icon className="h-5 w-5 mr-3" />
              {!isCollapsed && item.name}
            </div>
            {!isCollapsed && (
              isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )
            )}
          </button>
                     {isExpanded && !isCollapsed && item.children && (
             <div className="mt-1 space-y-1">
               {item.children.map(child => renderNavigationItem(child, level + 1))}
             </div>
           )}
        </div>
      );
    }

    return (
      <Link
        key={item.name}
        href={item.href!}
        className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
          level === 0 ? '' : 'ml-4'
        } ${
          isItemActive
            ? getActiveColor()
            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
        }`}
        title={isCollapsed ? item.name : undefined}
      >
        <item.icon className="h-5 w-5 mr-3" />
        {!isCollapsed && (
          <>
            {item.name}
            {item.badge && (
              <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                {item.badge}
              </span>
            )}
          </>
        )}
      </Link>
    );
  };

  if (!user || (user.role !== 'brand' && user.role !== 'influencer')) {
    return null;
  }

  return (
    <div className={`${isCollapsed ? 'w-16' : 'w-64'} bg-white shadow-lg h-screen flex flex-col transition-all duration-300`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className={`w-8 h-8 ${getBrandColor()} rounded-lg flex items-center justify-center`}>
            <span className="text-white font-bold text-sm">I</span>
          </div>
          {!isCollapsed && <span className="ml-2 text-lg font-semibold text-gray-900">Influ</span>}
        </div>
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded-md hover:bg-gray-100"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* User Info */}
      {!isCollapsed && (
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-700">
                {user.name?.charAt(0) || (user.role === 'brand' ? 'B' : 'I')}
              </span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {navigation.map(item => renderNavigationItem(item))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="space-y-2">
          <Link
            href={`/${user.role}/settings`}
            className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
            title={isCollapsed ? 'Settings' : undefined}
          >
            <Settings className="h-5 w-5 mr-3" />
            {!isCollapsed && 'Settings'}
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center px-3 py-2 text-sm font-medium text-red-700 rounded-md hover:bg-red-50 hover:text-red-900"
            title={isCollapsed ? 'Logout' : undefined}
          >
            <span className="h-5 w-5 mr-3">🚪</span>
            {!isCollapsed && 'Logout'}
          </button>
        </div>
      </div>
    </div>
  );
}
