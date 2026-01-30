'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";
import { Settings, Shield, Star } from "lucide-react";

const profileAvatar = PlaceHolderImages.find(p => p.id === 'profile-avatar');

type ProfileViewProps = {
  onShowFavorites: () => void;
};

const menuItems = [
    { icon: Star, label: "My Favorites", "aria-label": "My Favorites" },
    { icon: Settings, label: "Settings", "aria-label": "Settings" },
    { icon: Shield, label: "Help & Support", "aria-label": "Help & Support" },
]

export function ProfileView({ onShowFavorites }: ProfileViewProps) {
  const handleItemClick = (label: string) => {
    if (label === 'My Favorites') {
      onShowFavorites();
    }
    // Handle other clicks later if needed
  }

  return (
    <div className="bg-slate-100 dark:bg-neutral-950 min-h-full">
      <div className="p-8 pt-12 flex flex-col items-center gap-4 bg-card pb-12 rounded-b-3xl shadow-sm">
        <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
          {profileAvatar && <AvatarImage src={profileAvatar.imageUrl} alt="User profile" data-ai-hint={profileAvatar.imageHint} />}
          <AvatarFallback>C</AvatarFallback>
        </Avatar>
        <div className="text-center">
            <h1 className="text-2xl font-bold">Casey</h1>
            <p className="text-muted-foreground">Joined 2023</p>
        </div>
        <div className="flex items-center gap-6 pt-4">
            <div className="text-center">
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Friends</p>
            </div>
            <Separator orientation="vertical" className="h-10 bg-border/50" />
            <div className="text-center">
                <p className="text-2xl font-bold">5</p>
                <p className="text-sm text-muted-foreground">Events</p>
            </div>
        </div>
      </div>
      
      <div className="p-4 -mt-8">
        <Card className="shadow-lg">
            <CardContent className="p-2">
                <ul className="space-y-1">
                    {menuItems.map(item => (
                         <li key={item.label}>
                            <Button variant="ghost" className="w-full justify-start h-12 text-md gap-3 px-4" onClick={() => handleItemClick(item.label)}>
                               <item.icon className="w-5 h-5 text-muted-foreground"/>
                               <span>{item.label}</span>
                            </Button>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      </div>

       <div className="p-4">
        <Button variant="secondary" className="w-full h-12 text-md">
            Log Out
        </Button>
      </div>
    </div>
  );
}
