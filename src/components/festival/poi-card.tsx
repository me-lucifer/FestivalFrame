'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Star, Navigation } from "lucide-react";
import type { POI } from "./map-view";

type PoiCardProps = {
  poi: POI;
};

const getPoiImage = (imageId: string | undefined): ImagePlaceholder | undefined => {
    if (!imageId) return undefined;
    return PlaceHolderImages.find(p => p.id === imageId);
}

export function PoiCard({ poi }: PoiCardProps) {
    const poiImage = getPoiImage(poi.imageId);

    return (
        <div className="flex flex-col rounded-t-2xl overflow-hidden">
            {poiImage && (
                <div className="relative w-full h-48">
                    <Image src={poiImage.imageUrl} alt={poi.name} data-ai-hint={poiImage.imageHint} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
            )}
            <div className="p-6 space-y-4 bg-card flex-grow">
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold">{poi.name}</h2>
                    <p className="text-lg text-muted-foreground">{poi.category}</p>
                </div>
                <p className="text-foreground/90">{poi.description}</p>
                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <Button className="w-full" size="lg"><Navigation className="mr-2 h-5 w-5" /> Directions</Button>
                    <Button variant="outline" size="lg" className="w-full"><Star className="mr-2 h-5 w-5" /> Add to Schedule</Button>
                </div>
            </div>
        </div>
    );
}
