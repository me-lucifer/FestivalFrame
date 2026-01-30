'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Star, Navigation, Share2, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { POI } from "@/lib/pois";

type PoiCardProps = {
  poi: POI;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

const getPoiImage = (imageId: string | undefined): ImagePlaceholder | undefined => {
    if (!imageId) return undefined;
    return PlaceHolderImages.find(p => p.id === imageId);
}

export function PoiCard({ poi, isFavorite, onToggleFavorite }: PoiCardProps) {
    const poiImage = getPoiImage(poi.imageId);

    return (
        <div className="flex flex-col rounded-t-2xl overflow-hidden bg-card">
            {poiImage && (
                <div className="relative w-full h-48">
                    <Image src={poiImage.imageUrl} alt={poi.name} data-ai-hint={poiImage.imageHint} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-6 right-6">
                         <h2 className="text-3xl font-bold text-white shadow-lg">{poi.name}</h2>
                         <p className="text-lg text-white/90 shadow-sm font-medium">{poi.category}</p>
                    </div>
                </div>
            )}
            <div className="p-6 space-y-4 flex-grow">
                {!poiImage && (
                    <div className="space-y-1">
                        <h2 className="text-3xl font-bold">{poi.name}</h2>
                        <p className="text-lg text-muted-foreground">{poi.category}</p>
                    </div>
                )}
                <p className="text-foreground/90">{poi.description}</p>
                
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground border-t border-b py-3">
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{poi.hours}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>Attendance: 
                            <Badge variant={
                                poi.attendance === 'High' ? 'destructive' : poi.attendance === 'Med' ? 'secondary' : 'default'
                            } className="ml-1.5">{poi.attendance}</Badge>
                        </span>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <Button className="w-full" size="lg"><Navigation className="mr-2 h-5 w-5" /> Directions</Button>
                    <Button variant="outline" size="lg" className="w-full" onClick={onToggleFavorite}>
                        <Star className={cn("mr-2 h-5 w-5", isFavorite && "fill-yellow-400 text-yellow-400")} /> 
                        {isFavorite ? 'Favorited' : 'Favorite'}
                    </Button>
                     <Button variant="outline" size="icon" className="h-11 w-12 hidden sm:flex">
                        <Share2 className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
