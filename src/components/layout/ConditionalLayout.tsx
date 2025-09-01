'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import BrandLayout from './BrandLayout';
import InfluencerLayout from './InfluencerLayout';
import Header from './Header';

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const { user } = useAuth();

  // For brand users, show brand layout
  if (user && user.role === 'brand') {
    return <BrandLayout>{children}</BrandLayout>;
  }

  // For influencer users, show influencer layout
  if (user && user.role === 'influencer') {
    return <InfluencerLayout>{children}</InfluencerLayout>;
  }

  // For other users (admin, guest), show normal header layout
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>{children}</main>
    </div>
  );
}
