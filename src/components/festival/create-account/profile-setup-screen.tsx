'use client';

import { ArrowLeft, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

type ProfileSetupScreenProps = {
    onComplete: () => void;
    onSkip: () => void;
    onBack: () => void;
};

const profileSetupAvatar = PlaceHolderImages.find(p => p.id === 'profile-setup-avatar');


export function ProfileSetupScreen({ onComplete, onSkip, onBack }: ProfileSetupScreenProps) {
  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
        <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center justify-between">
            <button onClick={onBack} className="p-2 -ml-2">
                <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl font-bold">Setup Profile</h1>
            <Button variant="ghost" onClick={onSkip}>Skip</Button>
        </header>
        <div className="p-4 md:p-8 space-y-8">
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <Avatar className="w-28 h-28 border-4 border-white shadow-lg">
                        {profileSetupAvatar && <AvatarImage src={profileSetupAvatar.imageUrl} alt="Profile photo placeholder" data-ai-hint={profileSetupAvatar.imageHint} />}
                        <AvatarFallback>
                            <Camera className="w-8 h-8 text-muted-foreground" />
                        </AvatarFallback>
                    </Avatar>
                    <Button size="icon" className="absolute bottom-0 right-0 rounded-full w-9 h-9 border-2 border-background">
                        <Camera className="w-4 h-4" />
                    </Button>
                </div>
                 <Label htmlFor="nickname" className="text-lg font-semibold">Upload Photo</Label>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="nickname">Nickname</Label>
                <Input id="nickname" placeholder="How you'll appear to others" />
            </div>

            <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-card rounded-lg border">
                    <div>
                        <Label htmlFor="share-location" className="font-semibold">Share location</Label>
                        <p className="text-sm text-muted-foreground">Allow friends to see you on the map.</p>
                    </div>
                    <Switch id="share-location" />
                </div>
                <div className="flex items-center justify-between p-4 bg-card rounded-lg border">
                    <div>
                        <Label htmlFor="allow-mentions" className="font-semibold">Allow mentions</Label>
                        <p className="text-sm text-muted-foreground">Let others tag you in posts.</p>
                    </div>
                    <Switch id="allow-mentions" defaultChecked />
                </div>
            </div>

            <Button onClick={onComplete} className="w-full" size="lg">Complete</Button>
        </div>
    </div>
  );
}
