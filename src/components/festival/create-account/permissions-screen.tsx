'use client';

import { useState } from 'react';
import { ArrowLeft, Bell, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

type PermissionsScreenProps = {
    onContinue: (isLocationEnabled: boolean) => void;
    onBack: () => void;
};

export function PermissionsScreen({ onContinue, onBack }: PermissionsScreenProps) {
  const [isLocationEnabled, setIsLocationEnabled] = useState(false);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
        <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
            <button onClick={onBack} className="p-2 -ml-2">
                <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl font-bold text-center flex-grow -ml-8">Last Step</h1>
        </header>
        <div className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">Enable Features</h2>
            <p className="text-muted-foreground">We need a couple permissions to give you the best experience.</p>
        </div>
        <div className="px-4 md:px-8 space-y-6">
            <div className="flex items-start gap-4 p-4 bg-card rounded-lg border">
                <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-grow">
                   <Label htmlFor="location-permission" className="font-semibold text-base">Enable Location Services</Label>
                   <p className="text-sm text-muted-foreground">To show your location on the live map and help you find friends.</p>
                </div>
                <Switch
                  id="location-permission"
                  className="mt-1"
                  checked={isLocationEnabled}
                  onCheckedChange={setIsLocationEnabled}
                />
            </div>
            <div className="flex items-start gap-4 p-4 bg-card rounded-lg border">
                <div className="p-3 bg-accent/10 rounded-lg">
                   <Bell className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-grow">
                   <Label htmlFor="notifications-permission" className="font-semibold text-base">Enable Notifications</Label>
                   <p className="text-sm text-muted-foreground">For important updates, schedule changes, and surprise announcements.</p>
                </div>
                <Switch
                  id="notifications-permission"
                  className="mt-1"
                  checked={isNotificationsEnabled}
                  onCheckedChange={setIsNotificationsEnabled}
                />
            </div>
        </div>
        <div className="p-4 md:p-8 mt-4">
            <Button onClick={() => onContinue(isLocationEnabled)} className="w-full" size="lg">All Set! Let's Go</Button>
        </div>
    </div>
  );
}
