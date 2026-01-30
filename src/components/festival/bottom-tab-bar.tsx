"use client";

import { Map, Users, Bell, User, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Dispatch, SetStateAction } from 'react';

export type Tab = 'map' | 'social' | 'notifications' | 'profile';

type TabItem = {
  id: Tab;
  label: string;
  icon: LucideIcon;
};

const TABS: TabItem[] = [
  { id: 'map', label: 'Map', icon: Map },
  { id: 'social', label: 'Social', icon: Users },
  { id: 'notifications', label: 'Updates', icon: Bell },
  { id: 'profile', label: 'Profile', icon: User },
];

type BottomTabBarProps = {
  activeTab: Tab;
  setActiveTab: Dispatch<SetStateAction<Tab>>;
  unreadNotifications: number;
};

export function BottomTabBar({ activeTab, setActiveTab, unreadNotifications }: BottomTabBarProps) {
  return (
    <div className="flex justify-around items-center h-24 bg-card/80 backdrop-blur-lg border-t border-border/50 pb-4 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.05)]">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            "flex flex-col items-center justify-center gap-1 w-20 transition-all duration-200 ease-in-out",
            "text-muted-foreground",
            { "text-primary": activeTab === tab.id }
          )}
          aria-label={tab.label}
        >
          <div className="relative">
            <tab.icon className={cn("h-6 w-6 transition-transform", { "scale-110": activeTab === tab.id })} />
            {tab.id === 'notifications' && unreadNotifications > 0 && (
                <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-destructive ring-2 ring-card" />
            )}
          </div>
          <span className={cn("text-xs font-medium", { "font-bold": activeTab === tab.id })}>
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
}
