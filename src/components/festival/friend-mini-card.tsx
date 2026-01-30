'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MessageCircle, Send } from "lucide-react";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import type { Friend } from "./social-view";

type FriendMiniCardProps = {
  friend: Friend;
  onInvite: () => void;
  onMessage: () => void;
};

const getAvatar = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(p => p.id === id);

export function FriendMiniCard({ friend, onInvite, onMessage }: FriendMiniCardProps) {
  const avatar = getAvatar(friend.avatarId);

  return (
    <div className="flex flex-col rounded-t-2xl overflow-hidden bg-card p-6">
      <div className="flex items-center gap-4">
        <Avatar className="w-16 h-16 border-2 border-background shadow-md">
          {avatar && <AvatarImage src={avatar.imageUrl} alt={friend.name} data-ai-hint="person" />}
          <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-grow">
          <h2 className="text-xl font-bold">{friend.name}</h2>
          <p className="text-md text-muted-foreground">{friend.handle}</p>
        </div>
      </div>
      <div className="flex gap-2 pt-6">
        <Button className="w-full" size="lg" onClick={onInvite}><Send className="mr-2 h-5 w-5" /> Invite Here</Button>
        <Button variant="outline" size="lg" className="w-full" onClick={onMessage}><MessageCircle className="mr-2 h-5 w-5" /> Message</Button>
      </div>
    </div>
  );
}
