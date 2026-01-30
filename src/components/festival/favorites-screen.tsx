'use client';

import Image from 'next/image';
import { ArrowLeft, Star, HeartCrack } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { POI } from '@/lib/pois';

type FavoritesScreenProps = {
  onBack: () => void;
  favoritedPois: Set<string>;
  allPois: POI[];
  onSelectFavorite: (poiId: string) => void;
};

export function FavoritesScreen({ onBack, favoritedPois, allPois, onSelectFavorite }: FavoritesScreenProps) {
  const favoritePoisList = allPois.filter(poi => favoritedPois.has(poi.id));

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-center flex-grow -ml-8">My Favorites</h1>
      </header>

      <div className="p-4 space-y-4">
        {favoritePoisList.length > 0 ? (
          favoritePoisList.map(poi => {
            const poiImage = PlaceHolderImages.find(p => p.id === poi.imageId);
            return (
              <Card key={poi.id} onClick={() => onSelectFavorite(poi.id)} className="shadow-md hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer">
                <CardContent className="flex items-center gap-4 p-3">
                  {poiImage ? (
                    <Image src={poiImage.imageUrl} alt={poi.name} width={64} height={64} className="rounded-md object-cover aspect-square" data-ai-hint={poiImage.imageHint} />
                  ) : (
                    <div className="w-16 h-16 rounded-md bg-muted flex items-center justify-center">
                      <poi.icon className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-grow">
                    <p className="font-semibold">{poi.name}</p>
                    <p className="text-sm text-muted-foreground">{poi.category}</p>
                  </div>
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                </CardContent>
              </Card>
            )
          })
        ) : (
          <div className="text-center pt-20 animation-fade-in">
            <div className="inline-block p-4 bg-slate-200 dark:bg-neutral-800 rounded-full mb-4">
              <HeartCrack className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No Favorites Yet</h3>
            <p className="text-muted-foreground">Tap the star on a Point of Interest to save it here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
