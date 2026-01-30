'use client';

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Search, UserPlus, MessageCircle, Send, X, Check, Timer, Users, MessageSquare } from "lucide-react";
import { cn } from '@/lib/utils';
import { Separator } from '../ui/separator';
import { AddFriendScreen } from './add-friend-screen';
import type { MessageBubble, Notification } from '../festival-app';
import { formatDistanceToNow } from 'date-fns';

type SharingStatusValue = 'On' | 'Off' | 'Temporary';
type SharingStatus = {
  status: SharingStatusValue;
  expires?: number; // timestamp
};

export type Friend = {
  id: string;
  name: string;
  handle: string;
  avatarId: string;
  status: SharingStatus;
  position?: { top: string; left: string };
};

const getAvatar = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(p => p.id === id);

function Countdown({ expires }: { expires: number }) {
  const calculateTimeLeft = () => {
    const difference = expires - Date.now();
    let timeLeft: {minutes?: number, seconds?: number} = {};

    if (difference > 0) {
      timeLeft = {
        minutes: Math.floor((difference / 1000 / 60) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000 * 30); // update every 30s
    return () => clearTimeout(timer);
  });

  if (timeLeft.minutes && timeLeft.minutes > 0) {
    return <>{timeLeft.minutes}m left</>
  }

  return <span>Ending soon</span>;
}


function FriendStatusBadge({ status }: { status: SharingStatus }) {
  if (status.status === 'On') {
    return <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">Sharing</Badge>;
  }
  if (status.status === 'Off') {
    return <Badge variant="outline">Not Sharing</Badge>;
  }
  if (status.status === 'Temporary' && status.expires) {
    return (
      <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">
        <Timer className="w-3 h-3 mr-1" />
        <Countdown expires={status.expires} />
      </Badge>
    );
  }
  return null;
}

function FriendDetailSheet({ friend, onStatusChange, onClose }: { friend: Friend, onStatusChange: (status: SharingStatusValue) => void, onClose: () => void }) {
    const avatar = getAvatar(friend.avatarId);

    const handleSharingChange = (value: SharingStatusValue) => {
        onStatusChange(value);
    }
    
    return (
        <div className="flex flex-col h-full">
            <div className="p-6 flex flex-col items-center gap-4 bg-slate-50 dark:bg-neutral-800 -mx-6 -mt-6">
                <Avatar className="w-24 h-24 border-4 border-white dark:border-neutral-900 shadow-lg">
                    {avatar && <AvatarImage src={avatar.imageUrl} alt={friend.name} data-ai-hint="person" />}
                    <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="text-center">
                    <h2 className="text-2xl font-bold">{friend.name}</h2>
                    <p className="text-muted-foreground">{friend.handle}</p>
                </div>
            </div>
            
            <div className="p-6 space-y-6">
                 <div className="flex gap-2">
                    <Button className="w-full" size="lg"><MessageCircle className="mr-2 h-5 w-5" /> Message</Button>
                    <Button variant="outline" size="lg" className="w-full"><Send className="mr-2 h-5 w-5" /> Invite Here</Button>
                </div>

                <Separator />

                <div>
                    <Label className="text-base font-semibold">Location Sharing</Label>
                    <p className="text-sm text-muted-foreground mb-4">Choose what {friend.name} can see.</p>
                    <RadioGroup defaultValue={friend.status.status} onValueChange={handleSharingChange} className="gap-3">
                         <Label htmlFor="sharing-on" className="flex items-center justify-between p-4 bg-slate-100 dark:bg-neutral-800 rounded-lg border cursor-pointer has-[:checked]:bg-primary/10 has-[:checked]:border-primary dark:has-[:checked]:border-primary/50">
                            <div className="flex items-center gap-3">
                                <Check className="w-5 h-5 text-green-600" />
                                <div>
                                    <p className="font-semibold">Sharing On</p>
                                    <p className="text-xs text-muted-foreground">Always share your location.</p>
                                </div>
                            </div>
                            <RadioGroupItem value="On" id="sharing-on" />
                        </Label>
                         <Label htmlFor="sharing-temp" className="flex items-center justify-between p-4 bg-slate-100 dark:bg-neutral-800 rounded-lg border cursor-pointer has-[:checked]:bg-primary/10 has-[:checked]:border-primary dark:has-[:checked]:border-primary/50">
                            <div className="flex items-center gap-3">
                                <Timer className="w-5 h-5 text-blue-600" />
                                <div>
                                    <p className="font-semibold">Share for 1 Hour</p>
                                     <p className="text-xs text-muted-foreground">Share for a limited time.</p>
                                </div>
                            </div>
                            <RadioGroupItem value="Temporary" id="sharing-temp" />
                        </Label>
                         <Label htmlFor="sharing-off" className="flex items-center justify-between p-4 bg-slate-100 dark:bg-neutral-800 rounded-lg border cursor-pointer has-[:checked]:bg-primary/10 has-[:checked]:border-primary dark:has-[:checked]:border-primary/50">
                            <div className="flex items-center gap-3">
                               <X className="w-5 h-5 text-red-600" />
                                <div>
                                    <p className="font-semibold">Sharing Off</p>
                                     <p className="text-xs text-muted-foreground">Stop sharing your location.</p>
                                </div>
                            </div>
                            <RadioGroupItem value="Off" id="sharing-off" />
                        </Label>
                    </RadioGroup>
                </div>
            </div>
             <div className="mt-auto p-6 -mb-6">
                <Button variant="secondary" className="w-full" onClick={onClose}>Done</Button>
            </div>
        </div>
    );
}

type SocialViewProps = {
  friends: Friend[];
  setFriends: React.Dispatch<React.SetStateAction<Friend[]>>;
  messageBubbles: MessageBubble[];
  onAddNotification: (notification: Omit<Notification, 'id' | 'time' | 'read'>) => void;
};

export function SocialView({ friends, setFriends, messageBubbles, onAddNotification }: SocialViewProps) {
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);
  const [isAddingFriend, setIsAddingFriend] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFriends = useMemo(() => {
    if (!searchTerm) return friends;
    return friends.filter(friend => 
        friend.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        friend.handle.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [friends, searchTerm]);

  const handleStatusChange = (friendId: string, newStatusValue: SharingStatusValue) => {
    setFriends(currentFriends => currentFriends.map(f => {
      if (f.id === friendId) {
        const newStatus: SharingStatus = { status: newStatusValue };
        if (newStatusValue === 'Temporary') {
          newStatus.expires = Date.now() + 1000 * 60 * 60; // 1 hour from now
        }
        return { ...f, status: newStatus };
      }
      return f;
    }));
    
    setSelectedFriend(prev => {
        if (!prev) return null;
        const newStatus: SharingStatus = { status: newStatusValue };
        if (newStatusValue === 'Temporary') {
          newStatus.expires = Date.now() + 1000 * 60 * 60;
        }
        return {...prev, status: newStatus};
    });
  };

  const handleAddFriend = (newFriend: Friend) => {
    setFriends(currentFriends => [...currentFriends, newFriend]);
    setIsAddingFriend(false);
    onAddNotification({
        category: 'friends',
        icon: UserPlus,
        iconBg: "bg-green-100 dark:bg-green-900",
        iconColor: "text-green-600 dark:text-green-300",
        title: 'New Friend Added',
        description: `You are now friends with ${newFriend.name}.`,
    });
  };

  if (isAddingFriend) {
    return <AddFriendScreen 
        onBack={() => setIsAddingFriend(false)}
        onAddFriend={handleAddFriend}
    />
  }

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b">
        <h1 className="text-xl font-bold text-center">Friends</h1>
      </header>

      <div className="p-4 space-y-4">
        <div className="flex gap-2">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search friends..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <Button onClick={() => setIsAddingFriend(true)}><UserPlus className="mr-2 h-5 w-5" /> Add Friend</Button>
        </div>
        
        {friends.length > 0 ? (
          filteredFriends.length > 0 ? (
            <div className="space-y-2 animation-fade-in">
                {filteredFriends.map((friend) => {
                const avatar = getAvatar(friend.avatarId);
                return (
                    <Card key={friend.id} className="overflow-hidden shadow-sm hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer" onClick={() => setSelectedFriend(friend)}>
                        <CardContent className="flex items-center gap-4 p-3">
                            <Avatar>
                            {avatar && <AvatarImage src={avatar.imageUrl} alt={friend.name} data-ai-hint="person" />}
                            <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-grow">
                                <p className="font-semibold">{friend.name}</p>
                                <p className="text-sm text-muted-foreground">{friend.handle}</p>
                            </div>
                            <FriendStatusBadge status={friend.status} />
                        </CardContent>
                    </Card>
                );
                })}
            </div>
          ) : (
             <div className="text-center pt-20 animation-fade-in">
                <h3 className="text-lg font-semibold">No Results Found</h3>
                <p className="text-muted-foreground">Your search for "{searchTerm}" did not return any results.</p>
            </div>
          )
        ) : (
             <div className="text-center pt-20 animation-fade-in">
                <div className="inline-block p-4 bg-slate-200 dark:bg-neutral-800 rounded-full mb-4">
                    <Users className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold">Find Your Crew</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">Add friends to see their location on the map and share your festival experience.</p>
                 <Button onClick={() => setIsAddingFriend(true)} className="mt-6"><UserPlus className="mr-2 h-5 w-5" /> Add Your First Friend</Button>
            </div>
        )}

        {messageBubbles.length > 0 && (
            <>
                <Separator />
                <div>
                    <h2 className="text-lg font-semibold text-center mb-4 mt-4">Recent Bubbles</h2>
                    <div className="space-y-2 animation-fade-in">
                        {messageBubbles.map(bubble => (
                            <Card key={bubble.id} className="shadow-sm bg-background/70">
                                <CardContent className="p-3 flex items-start gap-3">
                                    <MessageSquare className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                                    <div className="flex-grow">
                                        <p className="text-sm">"{bubble.message}"</p>
                                        <p className="text-xs text-muted-foreground">
                                            Sent to {bubble.friendName} &middot; {formatDistanceToNow(bubble.timestamp, { addSuffix: true })}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </>
        )}
      </div>
      <Sheet open={!!selectedFriend} onOpenChange={(isOpen) => !isOpen && setSelectedFriend(null)}>
        <SheetContent side="bottom" className="rounded-t-2xl max-h-[85vh] p-0 bg-card border-none overflow-y-auto">
            {selectedFriend && <FriendDetailSheet 
                friend={selectedFriend}
                onClose={() => setSelectedFriend(null)}
                onStatusChange={(newStatus) => handleStatusChange(selectedFriend.id, newStatus)}
            />}
        </SheetContent>
      </Sheet>
    </div>
  );
}
