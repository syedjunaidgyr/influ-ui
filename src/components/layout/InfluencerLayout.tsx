'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import SharedNavigation from './SharedNavigation';
import Header from './Header';

interface InfluencerLayoutProps {
  children: React.ReactNode;
}

export default function InfluencerLayout({ children }: InfluencerLayoutProps) {
  const { user } = useAuth();
  const [isNavigationCollapsed, setIsNavigationCollapsed] = useState(false);

  // Only show influencer layout for influencer users
  if (!user || user.role !== 'influencer') {
    return (
      <>
        <Header />
        <main>{children}</main>
      </>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <SharedNavigation 
        isCollapsed={isNavigationCollapsed}
        onToggleCollapse={() => setIsNavigationCollapsed(!isNavigationCollapsed)}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
