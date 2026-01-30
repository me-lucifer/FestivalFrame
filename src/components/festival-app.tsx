'use client';

import { useState, useMemo } from 'react';
import { LandingScreen } from '@/components/festival/landing-screen';
import { ContinueScreen } from '@/components/festival/continue-screen';
import { SignupScreen } from '@/components/festival/create-account/signup-screen';
import { ProfileSetupScreen } from '@/components/festival/create-account/profile-setup-screen';
import { PermissionsScreen } from '@/components/festival/create-account/permissions-screen';
import { BottomTabBar, type Tab } from '@/components/festival/bottom-tab-bar';
import { MapView } from '@/components/festival/map-view';
import { SocialView, type Friend } from '@/components/festival/social-view';
import { NotificationsView } from '@/components/festival/notifications-view';
import { ProfileView } from '@/components/festival/profile-view';
import { ReportStep1Screen } from './festival/report/report-step1-screen';
import { ReportStep2Screen } from './festival/report/report-step2-screen';
import { ReportStep3Screen } from './festival/report/report-step3-screen';
import { ReportConfirmationScreen } from './festival/report/report-confirmation-screen';
import { ReportRateLimitScreen } from './festival/report/report-rate-limit-screen';

export type ReportType = 'Help Needed' | 'Crowd Danger' | 'Lost/Found';
export type Report = {
  id: string;
  type: ReportType;
  location: { top: string; left: string };
  note?: string;
  timestamp: number;
}
type AppScreen = 'landing' | 'continue' | 'signup' | 'profile-setup' | 'permissions' | 'main' | 'reporting-step-1' | 'reporting-step-2' | 'reporting-step-3' | 'reporting-confirmation' | 'reporting-rate-limit';

export type MessageBubble = {
  id: string;
  message: string;
  timestamp: number;
  friendName: string;
};

const initialFriends: Friend[] = [
  {
    id: 'friend-1',
    name: "Alex Domingo",
    handle: "@alexd",
    avatarId: "social-avatar-1",
    status: { status: 'On' },
    position: { top: '45%', left: '60%' },
  },
  {
    id: 'friend-2',
    name: "Maria Chen",
    handle: "@mariachen",
    avatarId: "social-avatar-2",
    status: { status: 'Temporary', expires: Date.now() + 1000 * 60 * 45 },
    position: { top: '65%', left: '55%' },
  },
  {
    id: 'friend-3',
    name: "Sam Jones",
    handle: "@samj",
    avatarId: "social-avatar-3",
    status: { status: 'Off' },
    position: { top: '30%', left: '30%' },
  },
  {
    id: 'friend-4',
    name: "Jessie Lee",
    handle: "@jesslee",
    avatarId: "social-avatar-4",
    status: { status: 'On' },
    position: { top: '80%', left: '45%' },
  },
    {
    id: 'friend-5',
    name: "Tom Williams",
    handle: "@tomw",
    avatarId: "social-avatar-5",
    status: { status: 'Off' },
    position: { top: '25%', left: '75%' },
  },
];

export function FestivalApp() {
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [activeTab, setActiveTab] = useState<Tab>('map');
  const [isLocationPermissionGranted, setIsLocationPermissionGranted] = useState(false);
  const [favoritedPois, setFavoritedPois] = useState<Set<string>>(new Set());
  const [friends, setFriends] = useState<Friend[]>(initialFriends);
  const [messageBubbles, setMessageBubbles] = useState<MessageBubble[]>([]);
  const [reportInProgress, setReportInProgress] = useState<Partial<Report>>({});
  const [submittedReport, setSubmittedReport] = useState<Report | null>(null);
  const [lastReportTimestamp, setLastReportTimestamp] = useState<number | null>(null);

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

  const handleAddBubble = (message: string, friendName: string) => {
    const newBubble: MessageBubble = {
      id: `bubble-${Date.now()}`,
      message,
      friendName,
      timestamp: Date.now(),
    };
    setMessageBubbles(prev => [newBubble, ...prev].slice(0, 5));
  };
  
  const handleStartReport = () => {
    setReportInProgress({ id: `report-${Date.now()}`, timestamp: Date.now() });
    setScreen('reporting-step-1');
  };

  const handleReportTypeSelect = (type: ReportType) => {
      setReportInProgress(prev => ({ ...prev, type }));
      setScreen('reporting-step-2');
  }

  const handleReportLocationConfirm = (location: { top: string; left: string }) => {
      setReportInProgress(prev => ({ ...prev, location }));
      setScreen('reporting-step-3');
  }

  const handleReportSubmit = (note?: string) => {
      const now = Date.now();
      const twoMinutes = 2 * 60 * 1000;

      if (lastReportTimestamp && (now - lastReportTimestamp < twoMinutes)) {
          setScreen('reporting-rate-limit');
          setReportInProgress({}); // Clear the in-progress report
          return;
      }

      const finalReport = { ...reportInProgress, note } as Report;
      setSubmittedReport(finalReport);
      setLastReportTimestamp(now);
      setReportInProgress({});
      setScreen('reporting-confirmation');
  }

  const mainAppContent = useMemo(() => {
    switch (activeTab) {
      case 'map':
        return <MapView 
          isLocationPermissionGranted={isLocationPermissionGranted}
          favoritedPois={favoritedPois}
          onToggleFavorite={handleToggleFavorite}
          friends={friends}
          messageBubbles={messageBubbles}
          onAddBubble={handleAddBubble}
          onStartReport={handleStartReport}
          submittedReport={submittedReport}
          onClearSubmittedReport={() => setSubmittedReport(null)}
        />;
      case 'social':
        return <SocialView friends={friends} setFriends={setFriends} messageBubbles={messageBubbles} />;
      case 'notifications':
        return <NotificationsView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <MapView 
          isLocationPermissionGranted={isLocationPermissionGranted}
          favoritedPois={favoritedPois}
          onToggleFavorite={handleToggleFavorite}
          friends={friends}
          messageBubbles={messageBubbles}
          onAddBubble={handleAddBubble}
          onStartReport={handleStartReport}
          submittedReport={submittedReport}
          onClearSubmittedReport={() => setSubmittedReport(null)}
        />;
    }
  }, [activeTab, isLocationPermissionGranted, favoritedPois, friends, messageBubbles, submittedReport]);
  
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
      case 'reporting-step-1':
        return <ReportStep1Screen 
            onBack={() => setScreen('main')} 
            onSelectType={handleReportTypeSelect} 
        />;
      case 'reporting-step-2':
        return <ReportStep2Screen 
            onBack={() => setScreen('reporting-step-1')} 
            onConfirmLocation={handleReportLocationConfirm}
        />;
      case 'reporting-step-3':
        return <ReportStep3Screen
            onBack={() => setScreen('reporting-step-2')}
            onSubmit={handleReportSubmit}
        />;
      case 'reporting-confirmation':
        return <ReportConfirmationScreen
            onDone={() => setScreen('main')}
        />;
       case 'reporting-rate-limit':
        return <ReportRateLimitScreen
            onBackToMap={() => setScreen('main')}
            lastReportTimestamp={lastReportTimestamp!}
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
  }, [screen, activeTab, mainAppContent, lastReportTimestamp]);

  return content;
}
