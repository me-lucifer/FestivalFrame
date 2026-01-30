'use client';

import Image from 'next/image';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

type ReportStep2ScreenProps = {
  onBack: () => void;
  onConfirmLocation: (location: { top: string; left: string }) => void;
};

const mapImage = PlaceHolderImages.find(p => p.id === 'festival-map');
const simulatedPinLocation = { top: '50%', left: '50%' };

export function ReportStep2Screen({ onBack, onConfirmLocation }: ReportStep2ScreenProps) {
  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full flex flex-col">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-center flex-grow -ml-8">Confirm Location</h1>
      </header>
      <div className="p-4 text-center">
        <h2 className="text-lg font-semibold">Is this where the issue is?</h2>
        <p className="text-muted-foreground text-sm">Drag the pin to the exact spot, or use your current location.</p>
      </div>
      <div className="flex-grow relative overflow-hidden bg-slate-200 dark:bg-neutral-800 m-4 rounded-lg shadow-inner">
        {mapImage && (
          <Image
            src={mapImage.imageUrl}
            alt={mapImage.description}
            data-ai-hint={mapImage.imageHint}
            fill
            className="object-cover opacity-30"
          />
        )}
        <div className="absolute -translate-x-1/2 -translate-y-full" style={simulatedPinLocation}>
          <div className="flex flex-col items-center gap-1 animate-bounce">
            <div className="p-2 bg-destructive rounded-full shadow-lg">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <div className="w-2 h-2 bg-destructive/50 rounded-full" />
          </div>
        </div>
      </div>
      <div className="p-4 space-y-2">
        <Button onClick={() => onConfirmLocation(simulatedPinLocation)} size="lg" className="w-full">Confirm Location</Button>
        <Button variant="outline" size="lg" className="w-full">Use My Current Location</Button>
      </div>
    </div>
  );
}
