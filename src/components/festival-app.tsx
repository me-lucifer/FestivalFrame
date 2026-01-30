"use client";

import { useState, useMemo } from 'react';
import { LandingScreen } from '@/components/festival/landing-screen';
import { BottomTabBar, type Tab } from '@/components/festival/bottom-tab-bar';
import { MapView } from '@/components/festival/map-view';
import { SocialView } from '@/components/festival/social-view';
import { NotificationsView } from '@/components/festival/notifications-view';
import { ProfileView } from '@/components/festival/profile-view';

export function FestivalApp() {
  const [appEntered, setAppEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('map');

  const handleEnter = () => {
    setAppEntered(true);
  };

  const content = useMemo(() => {
    switch (activeTab) {
      case 'map':
        return <MapView />;
      case 'social':
        return <SocialView />;
      case 'notifications':
        return <NotificationsView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <MapView />;
    }
  }, [activeTab]);

  if (!appEntered) {
    return <LandingScreen onEnter={handleEnter} />;
  }

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900">
      <div key={activeTab} className="flex-grow overflow-y-auto animation-fade-in">
        {content}
      </div>
      <BottomTabBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
