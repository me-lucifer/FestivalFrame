'use client';

import { useState } from 'react';
import { cn } from "@/lib/utils";
import { Mail } from "lucide-react";
import { Button } from '@/components/ui/button';
import type { Notification, NotificationCategory } from '../festival-app';

type NotificationsViewProps = {
  notifications: Notification[];
  onSelectNotification: (notification: Notification) => void;
  onMarkAllAsRead: () => void;
};

const filters: { id: NotificationCategory, label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'friends', label: 'Friends' },
    { id: 'organizer', label: 'Organizer' },
    { id: 'safety', label: 'Safety' },
];

export function NotificationsView({ notifications, onSelectNotification, onMarkAllAsRead }: NotificationsViewProps) {
  const [activeFilter, setActiveFilter] = useState<NotificationCategory>('all');

  const filteredNotifications = notifications.filter(
    (n) => activeFilter === 'all' || n.category === activeFilter
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
       <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center justify-between">
            <div className="w-20" />
            <h1 className="text-xl font-bold text-center flex-grow">Notifications</h1>
            <div className="w-20 text-right">
                {unreadCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={onMarkAllAsRead} className="text-xs">Mark all as read</Button>
                )}
            </div>
      </header>
      
      <div className="p-2 md:p-4">
        <div className="flex gap-2 mb-4 px-2">
            {filters.map(filter => (
                 <Button 
                    key={filter.id}
                    variant={activeFilter === filter.id ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setActiveFilter(filter.id)}
                    className="rounded-full flex-grow sm:flex-grow-0"
                >
                    {filter.label}
                </Button>
            ))}
        </div>

        {filteredNotifications.length > 0 ? (
            <ul className="space-y-3 animation-fade-in">
            {filteredNotifications.map((item) => (
                <li key={item.id} onClick={() => onSelectNotification(item)} className={cn(
                    "flex items-start gap-4 p-4 bg-card rounded-lg shadow-sm cursor-pointer hover:bg-slate-100 dark:hover:bg-neutral-900",
                    !item.read && "bg-primary/5 dark:bg-primary/10 border border-primary/20"
                )}>
                <div className={cn("relative flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center", item.iconBg)}>
                    <item.icon className={cn("w-5 h-5", item.iconColor)} />
                    {!item.read && (
                         <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-card" />
                    )}
                </div>
                <div className="flex-grow">
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <p className="text-xs text-muted-foreground/70 mt-1">{item.time}</p>
                </div>
                </li>
            ))}
            </ul>
        ) : (
            <div className="text-center pt-20 animation-fade-in">
                <div className="inline-block p-4 bg-slate-200 dark:bg-neutral-800 rounded-full mb-4">
                    <Mail className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold">No New Notifications</h3>
                <p className="text-muted-foreground">You're all caught up!</p>
            </div>
        )}
      </div>
    </div>
  );
}
