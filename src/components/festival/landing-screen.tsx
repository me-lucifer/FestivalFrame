import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, QrCode, MapPin } from "lucide-react";

type LandingScreenProps = {
  onEnter: () => void;
};

const landingBg = PlaceHolderImages.find(p => p.id === 'landing-background');

export function LandingScreen({ onEnter }: LandingScreenProps) {
  return (
    <div className="relative h-full w-full flex flex-col justify-between text-white">
      {landingBg && (
        <Image
          src={landingBg.imageUrl}
          alt={landingBg.description}
          data-ai-hint={landingBg.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      
      <div className="relative z-10 p-8 flex justify-end">
        <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
          <QrCode className="h-6 w-6 text-white" />
        </div>
      </div>
      
      <div className="relative z-10 p-8 space-y-4">
        <h1 className="font-headline text-5xl font-bold tracking-tight">
          Synergy Fest
        </h1>
        <div className="space-y-1">
          <p className="text-lg text-white/90">August 15-18, 2024</p>
          <div className="flex items-center gap-2 text-white/90">
            <MapPin className="h-4 w-4" />
            <p>Black Rock Desert, Nevada</p>
          </div>
        </div>
        <Button onClick={onEnter} size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg shadow-lg">
          Open Live Map
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
