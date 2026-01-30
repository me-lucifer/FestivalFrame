'use client';

import { useState } from 'react';
import { ArrowLeft, Search, UserPlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import type { Friend } from './social-view';

type AddFriendScreenProps = {
    onBack: () => void;
    onAddFriend: (friend: Friend) => void;
};

const mockSearchResults: Omit<Friend, 'id' | 'status'>[] = [
    {
        name: "Charlie Green",
        handle: "@charlieg",
        avatarId: "social-avatar-6",
    },
    {
        name: "David Park",
        handle: "@davidp",
        avatarId: "social-avatar-7",
    }
];

const getAvatar = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(p => p.id === id);

export function AddFriendScreen({ onBack, onAddFriend }: AddFriendScreenProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const handleAddFriend = (friendData: Omit<Friend, 'id' | 'status'>) => {
        const newFriend: Friend = {
            ...friendData,
            id: `friend-${Date.now()}`,
            status: { status: 'Off' } // Default status for new friend
        };
        onAddFriend(newFriend);
    };

    return (
        <div className="bg-slate-50 dark:bg-neutral-950 min-h-full flex flex-col animation-fade-in">
            <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
                <button onClick={onBack} className="p-2 -ml-2">
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <h1 className="text-xl font-bold text-center flex-grow -ml-8">Add Friend</h1>
            </header>
            <div className="p-4 space-y-4">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Search by nickname..." 
                        className="pl-10" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                         <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                            <X className="h-5 w-5 text-muted-foreground" />
                        </button>
                    )}
                </div>
            </div>
            
            {searchTerm ? (
                <div className="flex-grow p-4 space-y-2">
                    <p className="text-sm text-muted-foreground px-2">Search results for "{searchTerm}"</p>
                    {mockSearchResults.map((user) => {
                         const avatar = getAvatar(user.avatarId);
                         return (
                            <Card key={user.handle} className="overflow-hidden shadow-sm">
                                <CardContent className="flex items-center gap-4 p-3">
                                    <Avatar>
                                    {avatar && <AvatarImage src={avatar.imageUrl} alt={user.name} data-ai-hint="person" />}
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-grow">
                                        <p className="font-semibold">{user.name}</p>
                                        <p className="text-sm text-muted-foreground">{user.handle}</p>
                                    </div>
                                    <Button size="sm" onClick={() => handleAddFriend(user)}>
                                        <UserPlus className="mr-2 h-4 w-4" />
                                        Add
                                    </Button>
                                </CardContent>
                            </Card>
                         )
                    })}
                </div>
            ) : (
                <div className="flex-grow flex flex-col items-center justify-center text-center p-8">
                     <div className="p-4 bg-slate-200 dark:bg-neutral-800 rounded-full mb-4">
                        <Search className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold">Find Your Friends</h3>
                    <p className="text-muted-foreground">Search for your friends by their nickname to connect.</p>
                </div>
            )}
        </div>
    );
}
