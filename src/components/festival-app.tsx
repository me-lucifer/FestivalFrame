"use client";

import { useState, useMemo } from 'react';
import { LandingScreen } from '@/components/festival/landing-screen';
import { ContinueScreen } from '@/components/festival/continue-screen';
import { BottomTabBar, type Tab } from '@/components/festival/bottom-tab-bar';
import { MapView } from '@/components/festival/map-view';
import { SocialView } from '@/components/festival/social-view';
import { NotificationsView } from '@/components/festival/notifications-view';
import { ProfileView } from '@/components/festival/profile-view';

type AppScreen = 'landing' | 'continue' | 'main';

export function FestivalApp() {
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [activeTab, setActiveTab] = useState<Tab>('map');

  const mainAppContent = useMemo(() => {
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

  if (screen === 'landing') {
    return <LandingScreen onEnter={() => setScreen('continue')} />;
  }

  if (screen === 'continue') {
    return <ContinueScreen 
      onBack={() => setScreen('landing')}
      onGuest={() => setScreen('main')}
      onCreateAccount={() => setScreen('main')}
    />;
  }

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900">
      <div key={activeTab} className="flex-grow overflow-y-auto animation-fade-in">
        {mainAppContent}
      </div>
      <BottomTabBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
