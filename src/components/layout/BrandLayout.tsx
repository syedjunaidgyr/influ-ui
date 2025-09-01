'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import SharedNavigation from './SharedNavigation';
import Header from './Header';

interface BrandLayoutProps {
  children: React.ReactNode;
}

export default function BrandLayout({ children }: BrandLayoutProps) {
  const { user } = useAuth();
  const [isNavigationCollapsed, setIsNavigationCollapsed] = useState(false);

  // Only show brand layout for brand users
  if (!user || user.role !== 'brand') {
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
        {/* Header */}
        <Header />
        
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
