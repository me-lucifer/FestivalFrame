'use client';

import Image from "next/image";
import { useState, useEffect } from "react";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { MapPin, Layers, Search, Flag, ChevronDown, Music, Utensils, HeartPulse, Camera, Crown, DoorOpen, PersonStanding, Store, Beer, AlertTriangle, MessageSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PoiCard } from "./poi-card";
import { cn } from "@/lib/utils";
import { MapLayers } from "./map-layers";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FriendMiniCard } from "./friend-mini-card";
import { InviteModal } from "./invite-modal";
import type { Friend } from "./social-view";
import type { MessageBubble, Report, Notification } from "../festival-app";

const mapImage = PlaceHolderImages.find(p => p.id === 'festival-map');

export type POICategory = 'Stage' | 'Bar' | 'Restroom' | 'Entrance' | 'VIP' | 'First Aid' | 'Food' | 'Partner Booth' | 'Photo Spot';

export type POI = {
  id: string;
  name: string;
  category: POICategory;
  description: string;
  position: { top: string; left: string };
  hours: string;
  attendance: 'Low' | 'Med' | 'High';
  icon: LucideIcon;
  iconColor: string;
  imageId?: string;
};

const pois: POI[] = [
    { 
        id: 'main-stage', 
        name: 'Main Stage', 
        category: 'Stage', 
        description: 'The heart of Synergy Fest! Catch all the headliners here.', 
        position: { top: '35%', left: '50%' }, 
        icon: Music, 
        iconColor: 'text-purple-500', 
        imageId: 'poi-main-stage',
        hours: '12 PM - 2 AM',
        attendance: 'High',
    },
    { 
        id: 'food-court', 
        name: 'Food Court', 
        category: 'Food', 
        description: 'Grab a bite from a variety of delicious food trucks.', 
        position: { top: '60%', left: '25%' }, 
        icon: Utensils, 
        iconColor: 'text-orange-500',
        hours: '11 AM - 1 AM',
        attendance: 'Med',
    },
    { 
        id: 'info-booth', 
        name: 'Info & First Aid', 
        category: 'First Aid', 
        description: 'Lost? Have a question? Our friendly staff and medics are here to help.', 
        position: { top: '75%', left: '70%' }, 
        icon: HeartPulse, 
        iconColor: 'text-red-500',
        hours: '24/7',
        attendance: 'Low',
    },
    {
        id: 'oasis-bar',
        name: 'Oasis Bar',
        category: 'Bar',
        description: 'Quench your thirst with our signature cocktails and craft beers.',
        position: { top: '40%', left: '80%' },
        icon: Beer,
        iconColor: 'text-yellow-500',
        imageId: 'poi-bar',
        hours: '2 PM - 2 AM',
        attendance: 'High',
    },
    {
        id: 'main-entrance',
        name: 'Main Entrance',
        category: 'Entrance',
        description: 'Welcome to Synergy Fest! Your adventure starts here.',
        position: { top: '90%', left: '50%' },
        icon: DoorOpen,
        iconColor: 'text-green-500',
        hours: '24/7',
        attendance: 'Med',
    },
    {
        id: 'restrooms-1',
        name: 'Restrooms',
        category: 'Restroom',
        description: 'Primary restroom facilities. Kept clean for your comfort.',
        position: { top: '62%', left: '15%' },
        icon: PersonStanding,
        iconColor: 'text-blue-500',
        hours: '24/7',
        attendance: 'Med',
    },
    {
        id: 'vip-lounge',
        name: 'VIP Lounge',
        category: 'VIP',
        description: 'Exclusive access for VIP ticket holders. Chill out in style.',
        position: { top: '20%', left: '30%' },
        icon: Crown,
        iconColor: 'text-cyan-500',
        imageId: 'poi-vip',
        hours: '12 PM - 2 AM',
        attendance: 'Low',
    },
    {
        id: 'photo-op',
        name: 'Photo Spot',
        category: 'Photo Spot',
        description: 'The perfect backdrop for your festival photos. Tag us!',
        position: { top: '55%', left: '85%' },
        icon: Camera,
        iconColor: 'text-pink-500',
        imageId: 'poi-photo-spot',
        hours: '24/7',
        attendance: 'Med',
    },
     {
        id: 'partner-booth',
        name: 'Aura Collective',
        category: 'Partner Booth',
        description: 'Check out the latest from our partner, Aura Collective.',
        position: { top: '70%', left: '40%' },
        icon: Store,
        iconColor: 'text-indigo-500',
        hours: '10 AM - 8 PM',
        attendance: 'Low',
    },
];

const userLocation = { top: '50%', left: '40%' };

const getAvatar = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(p => p.id === id);

type MapViewProps = {
  isLocationPermissionGranted: boolean;
  favoritedPois: Set<string>;
  onToggleFavorite: (poiId: string) => void;
  friends: Friend[];
  messageBubbles: MessageBubble[];
  onAddBubble: (message: string, friendName: string) => void;
  onStartReport: () => void;
  submittedReport: Report | null;
  onClearSubmittedReport: () => void;
  onAddNotification: (notification: Omit<Notification, 'id' | 'time' | 'read'>) => void;
};

function isPoi(item: POI | Friend): item is POI {
    return 'category' in item;
}

export function MapView({ 
    isLocationPermissionGranted, 
    favoritedPois, 
    onToggleFavorite, 
    friends, 
    messageBubbles, 
    onAddBubble, 
    onStartReport,
    submittedReport,
    onClearSubmittedReport,
    onAddNotification
}: MapViewProps) {
  const [selectedItem, setSelectedItem] = useState<POI | Friend | null>(null);
  const [isLayersSheetOpen, setIsLayersSheetOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  
  const [showPois, setShowPois] = useState(true);
  const [showFriends, setShowFriends] = useState(true);
  const [showZones, setShowZones] = useState(false);
  const [mapMode, setMapMode] = useState<'day' | 'night'>('day');

  const { toast } = useToast();

  useEffect(() => {
    if (submittedReport) {
      const timer = setTimeout(() => {
        onClearSubmittedReport();
      }, 20000); // 20 seconds
      return () => clearTimeout(timer);
    }
  }, [submittedReport, onClearSubmittedReport]);

  const handleItemClick = (item: POI | Friend) => {
    setSelectedItem(item);
  };

  const handleSheetChange = (open: boolean) => {
    if (!open) {
      setSelectedItem(null);
    }
  }

  const handleSendMessage = (message: string) => {
    setIsInviteModalOpen(false);
    if (selectedItem && !isPoi(selectedItem)) {
        onAddBubble(message, selectedItem.name);
        toast({
            title: "Invite Sent!",
            description: `Your invitation has been sent to ${selectedItem.name}.`,
        });
        onAddNotification({
            category: 'friends',
            icon: MessageSquare,
            iconBg: "bg-blue-100 dark:bg-blue-900",
            iconColor: "text-blue-600 dark:text-blue-300",
            title: `You invited ${selectedItem.name}`,
            description: `Message: "${message}"`,
        });
    }
  }

  return (
    <>
        <Sheet open={!!selectedItem} onOpenChange={handleSheetChange}>
            <div className="relative w-full h-full bg-slate-200 dark:bg-neutral-800">
                {/* Map Background with subtle texture */}
                <div 
                    className="absolute inset-0 bg-repeat opacity-50" 
                    style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%2394a3b8\' fill-opacity=\'0.1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E")'}}
                />

                {mapImage ? (
                    <Image
                        src={mapImage.imageUrl}
                        alt={mapImage.description}
                        data-ai-hint={mapImage.imageHint}
                        fill
                        className={cn(
                            "object-cover transition-all duration-500",
                            mapMode === 'day' ? 'opacity-60' : 'opacity-20 grayscale'
                        )}
                    />
                ) : (
                    <div className="flex items-center justify-center h-full bg-muted">
                        <p>Map not available</p>
                    </div>
                )}
                
                {/* Gradient overlay */}
                <div className={cn(
                    "absolute inset-0 transition-all duration-500",
                    mapMode === 'day' ? 'bg-gradient-to-t from-background/30 via-transparent to-background/30' : 'bg-gradient-to-t from-black/70 via-black/10 to-transparent'
                )} />


                {/* POIs and User Marker */}
                <div className="absolute inset-0">
                    {showPois && pois.map(poi => (
                        <button 
                            key={poi.id} 
                            className="absolute -translate-x-1/2 -translate-y-1/2" 
                            style={{ top: poi.position.top, left: poi.position.left }}
                            onClick={() => handleItemClick(poi)}
                        >
                            <div className="flex flex-col items-center gap-1 animate-fade-in group">
                                <div className="p-2 bg-background rounded-full shadow-lg transition-transform group-hover:scale-110">
                                    <poi.icon className={cn("w-5 h-5", poi.iconColor)} />
                                </div>
                                 <span className={cn(
                                     "text-xs font-bold text-foreground bg-background/70 px-2 py-0.5 rounded-full shadow-sm",
                                     mapMode === 'night' && "bg-neutral-900/80 text-white"
                                 )}>{poi.name}</span>
                            </div>
                        </button>
                    ))}
                    
                    {showFriends && friends.filter(f => f.position && (f.status.status === 'On' || f.status.status === 'Temporary')).map(friend => {
                        const avatar = getAvatar(friend.avatarId);
                        return (
                             <button 
                                key={friend.id} 
                                className="absolute -translate-x-1/2 -translate-y-1/2" 
                                style={{ top: friend.position!.top, left: friend.position!.left }}
                                onClick={() => handleItemClick(friend)}
                            >
                                <div className="relative flex flex-col items-center gap-1 animate-fade-in group">
                                     <span className="absolute inline-flex h-10 w-10 animate-ping rounded-full bg-primary/50 opacity-75"></span>
                                    <Avatar className="w-10 h-10 border-2 border-white dark:border-neutral-800 shadow-md transition-transform group-hover:scale-110">
                                        {avatar && <AvatarImage src={avatar.imageUrl} alt={friend.name} />}
                                        <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className={cn(
                                        "text-xs font-bold text-foreground bg-background/70 px-2 py-0.5 rounded-full shadow-sm",
                                        mapMode === 'night' && "bg-neutral-900/80 text-white"
                                    )}>{friend.name}</span>
                                </div>
                            </button>
                        )
                    })}

                    {isLocationPermissionGranted && (
                        <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-fade-in" style={{ top: userLocation.top, left: userLocation.left }}>
                            <div className="relative flex items-center justify-center w-8 h-8">
                                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                                 <div className="relative w-4 h-4 rounded-full bg-primary border-2 border-white shadow-md" />
                            </div>
                            <p className={cn(
                                "text-xs font-bold text-center text-white bg-primary rounded-full px-2 py-0.5 mt-1 shadow-sm",
                                mapMode === 'night' && "bg-blue-400"
                            )}>You</p>
                        </div>
                    )}
                    
                    {isLocationPermissionGranted && messageBubbles.map(bubble => {
                        if (Date.now() - bubble.timestamp > 10000) return null;

                        return (
                            <div
                                key={bubble.id}
                                className="absolute -translate-x-1/2 -translate-y-full animate-fade-in"
                                style={{ top: 'calc(50% - 2.5rem)', left: 'calc(40% + 2rem)' }}
                            >
                                <div className="bg-background/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-lg relative max-w-xs text-center">
                                    <p className="text-sm font-medium">"{bubble.message}"</p>
                                    <div className="absolute left-1/2 -translate-x-1/2 bottom-[-8px] w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-background/90" />
                                </div>
                            </div>
                        );
                    })}

                    {submittedReport && (
                        <div 
                            className="absolute -translate-x-1/2 -translate-y-1/2 animate-fade-in" 
                            style={{ top: submittedReport.location.top, left: submittedReport.location.left }}
                        >
                            <div className="flex flex-col items-center gap-1">
                                <div className="p-2 bg-destructive rounded-full shadow-lg">
                                    <AlertTriangle className="w-6 h-6 text-white" />
                                </div>
                                <span className={cn(
                                    "text-xs font-bold text-destructive-foreground bg-destructive/80 px-2 py-0.5 rounded-full shadow-sm",
                                )}>{submittedReport.type}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Top Overlay */}
                <div className="absolute top-0 left-0 right-0 p-4 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                             <Badge variant="outline" className="bg-background/80 backdrop-blur-sm h-10 px-3 flex items-center gap-2 shadow-md cursor-pointer hover:bg-accent/20">
                                <span className="font-bold">Synergy Fest</span>
                                <ChevronDown className="h-4 w-4" />
                            </Badge>
                            <Badge variant="destructive" className="items-center gap-1.5 h-10 shadow-md">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/80 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                                </span>
                                Live
                            </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="secondary" size="icon" className="shadow-md h-10 w-10">
                                <Search className="h-5 w-5" />
                            </Button>
                            <Sheet open={isLayersSheetOpen} onOpenChange={setIsLayersSheetOpen}>
                                <SheetTrigger asChild>
                                    <Button variant="secondary" size="icon" className="shadow-md h-10 w-10">
                                        <Layers className="h-5 w-5" />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="bottom" className="rounded-t-2xl p-0 bg-transparent border-none">
                                    <MapLayers 
                                        showPois={showPois}
                                        onShowPoisChange={setShowPois}
                                        showFriends={showFriends}
                                        onShowFriendsChange={setShowFriends}
                                        showZones={showZones}
                                        onShowZonesChange={setShowZones}
                                        mapMode={mapMode}
                                        onMapModeChange={setMapMode}
                                    />
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>

                    {!isLocationPermissionGranted && (
                        <Alert variant="default" className="bg-background/80 backdrop-blur-sm shadow-lg animate-fade-in">
                            <MapPin className="h-5 w-5" />
                            <AlertTitle className="font-bold">Find Your Friends</AlertTitle>
                            <AlertDescription className="text-foreground/80">
                                Enable location services to see your position on the map.
                            </AlertDescription>
                            <Button size="sm" className="mt-3 w-full">Enable Location</Button>
                        </Alert>
                    )}
                </div>
                
                 {/* Floating Action Button */}
                <Button onClick={onStartReport} size="icon" className="absolute bottom-6 right-4 rounded-full w-14 h-14 shadow-lg bg-accent hover:bg-accent/90">
                    <Flag className="w-6 h-6" />
                    <span className="sr-only">Report an issue</span>
                </Button>
            </div>

            <SheetContent side="bottom" className="rounded-t-2xl p-0 max-h-[80vh] overflow-y-auto bg-transparent border-none">
                {selectedItem && (isPoi(selectedItem) ? (
                    <PoiCard 
                      poi={selectedItem}
                      isFavorite={favoritedPois.has(selectedItem.id)}
                      onToggleFavorite={() => onToggleFavorite(selectedItem.id)}
                    />
                ) : (
                    <FriendMiniCard 
                        friend={selectedItem}
                        onInvite={() => setIsInviteModalOpen(true)}
                        onMessage={() => {
                             toast({ title: 'Coming Soon!', description: 'Messaging is not yet implemented.' });
                        }}
                    />
                ))}
            </SheetContent>
        </Sheet>
        {selectedItem && !isPoi(selectedItem) && (
            <InviteModal 
                isOpen={isInviteModalOpen}
                onOpenChange={setIsInviteModalOpen}
                friendName={selectedItem.name}
                onSendMessage={handleSendMessage}
            />
        )}
    </>
  );
}
