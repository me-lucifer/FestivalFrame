'use client';

import Image from "next/image";
import { useState } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { MapPin, Layers, Search, Flag, ChevronDown, Music, Utensils, Info } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PoiCard } from "./poi-card";
import { cn } from "@/lib/utils";

const mapImage = PlaceHolderImages.find(p => p.id === 'festival-map');

export type POI = {
  id: string;
  name: string;
  category: string;
  description: string;
  position: { top: string; left: string };
  icon: LucideIcon;
  iconColor: string;
  imageId?: string;
};

const pois: POI[] = [
    { 
        id: 'main-stage', 
        name: 'Main Stage', 
        category: 'Music Venue', 
        description: 'The heart of Synergy Fest! Catch all the headliners here.', 
        position: { top: '35%', left: '50%' }, 
        icon: Music, 
        iconColor: 'text-chart-1', 
        imageId: 'poi-main-stage' 
    },
    { 
        id: 'food-court', 
        name: 'Food Court', 
        category: 'Sustenance', 
        description: 'Grab a bite from a variety of delicious food trucks.', 
        position: { top: '60%', left: '25%' }, 
        icon: Utensils, 
        iconColor: 'text-chart-4' 
    },
    { 
        id: 'info-booth', 
        name: 'Info Booth', 
        category: 'Services', 
        description: 'Lost? Have a question? Our friendly staff is here to help.', 
        position: { top: '75%', left: '70%' }, 
        icon: Info, 
        iconColor: 'text-chart-2' 
    },
];

const userLocation = { top: '50%', left: '40%' };

type MapViewProps = {
  isLocationPermissionGranted: boolean;
};

export function MapView({ isLocationPermissionGranted }: MapViewProps) {
  const [selectedPoi, setSelectedPoi] = useState<POI | null>(null);

  const handlePoiClick = (poi: POI) => {
    setSelectedPoi(poi);
  };

  const handleSheetChange = (open: boolean) => {
    if (!open) {
      setSelectedPoi(null);
    }
  }

  return (
    <Sheet open={!!selectedPoi} onOpenChange={handleSheetChange}>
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
                    className="object-cover opacity-60"
                />
            ) : (
                <div className="flex items-center justify-center h-full bg-muted">
                    <p>Map not available</p>
                </div>
            )}
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-background/30" />


            {/* POIs and User Marker */}
            <div className="absolute inset-0">
                {pois.map(poi => (
                    <button 
                        key={poi.id} 
                        className="absolute -translate-x-1/2 -translate-y-1/2" 
                        style={{ top: poi.position.top, left: poi.position.left }}
                        onClick={() => handlePoiClick(poi)}
                    >
                        <div className="flex flex-col items-center gap-1 animate-fade-in group">
                            <div className="p-2 bg-background rounded-full shadow-lg transition-transform group-hover:scale-110">
                                <poi.icon className={cn("w-5 h-5", poi.iconColor)} />
                            </div>
                             <span className="text-xs font-bold text-foreground bg-background/70 px-2 py-0.5 rounded-full shadow-sm">{poi.name}</span>
                        </div>
                    </button>
                ))}
                
                {isLocationPermissionGranted && (
                    <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-fade-in" style={{ top: userLocation.top, left: userLocation.left }}>
                        <div className="relative flex items-center justify-center w-8 h-8">
                             <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                             <div className="relative w-4 h-4 rounded-full bg-primary border-2 border-white shadow-md" />
                        </div>
                        <p className="text-xs font-bold text-center text-white bg-primary rounded-full px-2 py-0.5 mt-1 shadow-sm">You</p>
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
                        <Button variant="secondary" size="icon" className="shadow-md h-10 w-10">
                            <Layers className="h-5 w-5" />
                        </Button>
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
            <Button size="icon" className="absolute bottom-6 right-4 rounded-full w-14 h-14 shadow-lg bg-accent hover:bg-accent/90">
                <Flag className="w-6 h-6" />
                <span className="sr-only">Report an issue</span>
            </Button>
        </div>

        <SheetContent side="bottom" className="rounded-t-2xl p-0 max-h-[80vh] overflow-y-auto bg-transparent border-none">
            {selectedPoi && <PoiCard poi={selectedPoi} />}
        </SheetContent>
    </Sheet>
  );
}
