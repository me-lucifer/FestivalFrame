import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Send } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const socialPosts = [
  {
    user: "Alex Domingo",
    handle: "@alexd",
    time: "2m ago",
    avatarId: "social-avatar-1",
    content: "The main stage is absolutely electric! 🔥 #SynergyFest2024",
    likes: 128,
    comments: 12,
  },
  {
    user: "Maria Chen",
    handle: "@mariachen",
    time: "15m ago",
    avatarId: "social-avatar-2",
    content: "Has anyone tried the tacos from the 'Cosmic Cantina' truck? They are out of this world! 🌮🚀",
    likes: 74,
    comments: 23,
  },
  {
    user: "Sam Jones",
    handle: "@samj",
    time: "45m ago",
    avatarId: "social-avatar-3",
    content: "Lost my sunglasses near the Ferris wheel. If you find a pair of blue Ray-Bans, please let me know! 🙏",
    likes: 33,
    comments: 8,
  },
  {
    user: "Alex Domingo",
    handle: "@alexd",
    time: "1h ago",
    avatarId: "social-avatar-1",
    content: "Sunset set from DJ Chromatic was pure magic. What a vibe.",
    likes: 256,
    comments: 45,
  },
];

const getAvatar = (id: string) => PlaceHolderImages.find(p => p.id === id);

export function SocialView() {
  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
      <header className="sticky top-0 z-10 p-4 bg-background/80 backdrop-blur-sm border-b">
        <h1 className="text-xl font-bold text-center">Social Feed</h1>
      </header>
      <div className="p-4 space-y-4">
        {socialPosts.map((post, index) => {
          const avatar = getAvatar(post.avatarId);
          return (
            <Card key={index} className="overflow-hidden shadow-sm">
              <CardHeader className="flex flex-row items-center gap-4 p-4">
                <Avatar>
                  {avatar && <AvatarImage src={avatar.imageUrl} alt={post.user} data-ai-hint="person" />}
                  <AvatarFallback>{post.user.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <p className="font-semibold">{post.user}</p>
                  <p className="text-sm text-muted-foreground">{post.handle} · {post.time}</p>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 space-y-4">
                <p className="text-foreground/90">{post.content}</p>
                <div className="flex justify-between items-center text-muted-foreground pt-2 border-t">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 hover:text-red-500 transition-colors"><Heart className="w-4 h-4" /> {post.likes}</button>
                    <button className="flex items-center gap-1.5 hover:text-primary transition-colors"><MessageCircle className="w-4 h-4" /> {post.comments}</button>
                  </div>
                  <button className="hover:text-primary transition-colors"><Send className="w-4 h-4" /></button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
