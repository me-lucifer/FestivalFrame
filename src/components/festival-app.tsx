"use client";

import { useState, useMemo } from 'react';
import { LandingScreen } from '@/components/festival/landing-screen';
import { ContinueScreen } from '@/components/festival/continue-screen';
import { SignupScreen } from '@/components/festival/create-account/signup-screen';
import { ProfileSetupScreen } from '@/components/festival/create-account/profile-setup-screen';
import { PermissionsScreen } from '@/components/festival/create-account/permissions-screen';
import { BottomTabBar, type Tab } from '@/components/festival/bottom-tab-bar';
import { MapView } from '@/components/festival/map-view';
import { SocialView } from '@/components/festival/social-view';
import { NotificationsView } from '@/components/festival/notifications-view';
import { ProfileView } from '@/components/festival/profile-view';

type AppScreen = 'landing' | 'continue' | 'signup' | 'profile-setup' | 'permissions' | 'main';

export function FestivalApp() {
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [activeTab, setActiveTab] = useState<Tab>('map');
  const [isLocationPermissionGranted, setIsLocationPermissionGranted] = useState(false);
  const [favoritedPois, setFavoritedPois] = useState<Set<string>>(new Set());

  const handleToggleFavorite = (poiId: string) => {
    setFavoritedPois(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(poiId)) {
        newFavorites.delete(poiId);
      } else {
        newFavorites.add(poiId);
      }
      return newFavorites;
    });
  };

  const mainAppContent = useMemo(() => {
    switch (activeTab) {
      case 'map':
        return <MapView 
          isLocationPermissionGranted={isLocationPermissionGranted}
          favoritedPois={favoritedPois}
          onToggleFavorite={handleToggleFavorite}
        />;
      case 'social':
        return <SocialView />;
      case 'notifications':
        return <NotificationsView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <MapView 
          isLocationPermissionGranted={isLocationPermissionGranted}
          favoritedPois={favoritedPois}
          onToggleFavorite={handleToggleFavorite}
        />;
    }
  }, [activeTab, isLocationPermissionGranted, favoritedPois]);
  
  const content = useMemo(() => {
    switch (screen) {
      case 'landing':
        return <LandingScreen onEnter={() => setScreen('continue')} />;
      case 'continue':
        return <ContinueScreen 
          onBack={() => setScreen('landing')}
          onGuest={() => {
            setIsLocationPermissionGranted(false);
            setScreen('main');
          }}
          onCreateAccount={() => setScreen('signup')}
        />;
      case 'signup':
        return <SignupScreen
            onBack={() => setScreen('continue')}
            onContinue={() => setScreen('profile-setup')}
        />;
      case 'profile-setup':
        return <ProfileSetupScreen
            onBack={() => setScreen('signup')}
            onComplete={() => setScreen('permissions')}
            onSkip={() => setScreen('permissions')}
        />;
      case 'permissions':
        return <PermissionsScreen
            onBack={() => setScreen('profile-setup')}
            onContinue={(isLocationEnabled) => {
                setIsLocationPermissionGranted(isLocationEnabled);
                setScreen('main');
            }}
        />;
      case 'main':
        return (
          <div className="flex flex-col h-full bg-white dark:bg-neutral-900">
            <div key={activeTab} className="flex-grow overflow-y-auto animation-fade-in">
              {mainAppContent}
            </div>
            <BottomTabBar activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        );
      default:
        return <LandingScreen onEnter={() => setScreen('continue')} />;
    }
  }, [screen, activeTab, mainAppContent]);

  return content;
}
