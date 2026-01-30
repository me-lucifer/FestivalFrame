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
import { NotificationDetailScreen } from './festival/notification-detail-screen';
import { FavoritesScreen } from './festival/favorites-screen';
import { SearchScreen } from './festival/search-screen';
import type { LucideIcon } from 'lucide-react';
import { Zap, Utensils, UserPlus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { pois, type POI } from '@/lib/pois';

export type ReportType = 'Help Needed' | 'Crowd Danger' | 'Lost/Found';
export type Report = {
  id: string;
  type: ReportType;
  location: { top: string; left: string };
  note?: string;
  timestamp: number;
}
export type NotificationCategory = 'all' | 'friends' | 'organizer' | 'safety';
export type Notification = {
  id: string;
  category: Omit<NotificationCategory, 'all'>;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
};

type AppScreen = 'landing' | 'continue' | 'signup' | 'profile-setup' | 'permissions' | 'main' | 'reporting-step-1' | 'reporting-step-2' | 'reporting-step-3' | 'reporting-confirmation' | 'reporting-rate-limit' | 'notification-detail' | 'favorites' | 'search';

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

const initialNotifications: Notification[] = [
    {
        id: 'noti-1',
        category: 'organizer',
        icon: Zap,
        iconBg: "bg-purple-100 dark:bg-purple-900",
        iconColor: "text-purple-600 dark:text-purple-300",
        title: "Surprise Guest!",
        description: "Don't miss a special guest appearance at the Main Stage in 15 minutes.",
        time: "2m ago",
        read: false,
    },
    {
        id: 'noti-2',
        category: 'organizer',
        icon: Utensils,
        iconBg: "bg-green-100 dark:bg-green-900",
        iconColor: "text-green-600 dark:text-green-300",
        title: "Happy Hour",
        description: "50% off all drinks at the Oasis Bar for the next hour. Cheers!",
        time: "30m ago",
        read: true,
    },
    {
        id: 'noti-3',
        category: 'friends',
        icon: UserPlus,
        iconBg: "bg-blue-100 dark:bg-blue-900",
        iconColor: "text-blue-600 dark:text-blue-300",
        title: "New Friend Request",
        description: "Charlie Green wants to be your friend.",
        time: "45m ago",
        read: true,
    },
    {
        id: 'noti-4',
        category: 'organizer',
        icon: Zap,
        iconBg: "bg-purple-100 dark:bg-purple-900",
        iconColor: "text-purple-600 dark:text-purple-300",
        title: "Schedule Change",
        description: "DJ Lumina will now be playing at 10 PM instead of 9 PM at the Neon Garden.",
        time: "1h ago",
        read: true,
    },
];

export function FestivalApp() {
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [activeTab, setActiveTab] = useState<Tab>('map');
  const [isLocationPermissionGranted, setIsLocationPermissionGranted] = useState(false);
  const [favoritedPois, setFavoritedPois] = useState<Set<string>>(new Set(['main-stage', 'oasis-bar']));
  const [friends, setFriends] = useState<Friend[]>(initialFriends);
  const [messageBubbles, setMessageBubbles] = useState<MessageBubble[]>([]);
  const [reportInProgress, setReportInProgress] = useState<Partial<Report>>({});
  const [submittedReport, setSubmittedReport] = useState<Report | null>(null);
  const [lastReportTimestamp, setLastReportTimestamp] = useState<number | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [poiToSelect, setPoiToSelect] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  
  const unreadNotificationCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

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

  const handleAddNotification = (notification: Omit<Notification, 'id' | 'time' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `noti-${Date.now()}`,
      time: formatDistanceToNow(new Date(), { addSuffix: true }),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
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

  const handleSelectNotification = (notification: Notification) => {
    setSelectedNotification(notification);
    setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, read: true } : n));
    setScreen('notification-detail');
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({...n, read: true})));
  };

  const handleBackFromNotificationDetail = () => {
    setSelectedNotification(null);
    setScreen('main');
  };

  const handleSelectFavorite = (poiId: string) => {
    setPoiToSelect(poiId);
    setScreen('main');
    setActiveTab('map');
  };

  const handleSelectPoiFromSearch = (poiId: string) => {
    setPoiToSelect(poiId);
    setScreen('main');
    setActiveTab('map');
    // Add to recent searches, avoiding duplicates and limiting size
    setRecentSearches(prev => {
      const newRecents = [poiId, ...prev.filter(id => id !== poiId)];
      return newRecents.slice(0, 3); // Keep last 3
    });
  };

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
          onAddNotification={handleAddNotification}
          poiToSelect={poiToSelect}
          onPoiSelected={() => setPoiToSelect(null)}
          onStartSearch={() => setScreen('search')}
        />;
      case 'social':
        return <SocialView 
          friends={friends} 
          setFriends={setFriends} 
          messageBubbles={messageBubbles} 
          onAddNotification={handleAddNotification}
        />;
      case 'notifications':
        return <NotificationsView 
          notifications={notifications}
          onSelectNotification={handleSelectNotification}
          onMarkAllAsRead={handleMarkAllAsRead}
        />;
      case 'profile':
        return <ProfileView onShowFavorites={() => setScreen('favorites')} />;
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
          onAddNotification={handleAddNotification}
          poiToSelect={poiToSelect}
          onPoiSelected={() => setPoiToSelect(null)}
          onStartSearch={() => setScreen('search')}
        />;
    }
  }, [activeTab, isLocationPermissionGranted, favoritedPois, friends, messageBubbles, submittedReport, notifications, poiToSelect]);
  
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
       case 'notification-detail':
        return <NotificationDetailScreen
            notification={selectedNotification!}
            onBack={handleBackFromNotificationDetail}
        />;
      case 'favorites':
        return <FavoritesScreen
          onBack={() => { setActiveTab('profile'); setScreen('main'); }}
          favoritedPois={favoritedPois}
          allPois={pois}
          onSelectFavorite={handleSelectFavorite}
        />;
      case 'search':
        const recentPois = recentSearches.map(id => pois.find(p => p.id === id)).filter(Boolean) as POI[];
        return <SearchScreen
          onBack={() => setScreen('main')}
          allPois={pois}
          recentPois={recentPois}
          onSelectPoi={handleSelectPoiFromSearch}
        />;
      case 'main':
        return (
          <div className="flex flex-col h-full bg-white dark:bg-neutral-900">
            <div key={activeTab} className="flex-grow overflow-y-auto animation-fade-in">
              {mainAppContent}
            </div>
            <BottomTabBar activeTab={activeTab} setActiveTab={setActiveTab} unreadNotifications={unreadNotificationCount} />
          </div>
        );
      default:
        return <LandingScreen onEnter={() => setScreen('continue')} />;
    }
  }, [screen, activeTab, mainAppContent, lastReportTimestamp, selectedNotification, unreadNotificationCount, favoritedPois, recentSearches]);

  return content;
}
