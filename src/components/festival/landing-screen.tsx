import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

type LandingScreenProps = {
  onEnter: () => void;
};

const landingBg = PlaceHolderImages.find(p => p.id === 'landing-background');

export function LandingScreen({ onEnter }: LandingScreenProps) {
  return (
    <div className="relative h-full w-full flex flex-col justify-end text-white">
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
      <div className="relative z-10 p-8 space-y-4">
        <h1 className="font-headline text-5xl font-bold tracking-tight">
          Synergy Fest
        </h1>
        <p className="text-lg text-white/90">August 15-18, 2024</p>
        <Button onClick={onEnter} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg shadow-lg">
          Enter Event
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
