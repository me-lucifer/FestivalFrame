'use client';

import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Notification } from '../festival-app';

type NotificationDetailScreenProps = {
  notification: Notification;
  onBack: () => void;
};

export function NotificationDetailScreen({ notification, onBack }: NotificationDetailScreenProps) {
  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-center flex-grow -ml-8">Notification</h1>
      </header>
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-4">
            <div className={cn("flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center", notification.iconBg)}>
                <notification.icon className={cn("w-6 h-6", notification.iconColor)} />
            </div>
            <div>
                <h2 className="text-2xl font-bold">{notification.title}</h2>
                <p className="text-sm text-muted-foreground">{notification.time}</p>
            </div>
        </div>
        <p className="text-base text-foreground/90 leading-relaxed">
            {notification.description}
        </p>
      </div>
    </div>
  );
}
