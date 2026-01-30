'use client';

import { useState, useMemo } from 'react';
import { ArrowLeft, Search, Clock, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { type POI } from '@/lib/pois';

type SearchScreenProps = {
  onBack: () => void;
  allPois: POI[];
  recentPois: POI[];
  onSelectPoi: (poiId: string) => void;
};

export function SearchScreen({ onBack, allPois, recentPois, onSelectPoi }: SearchScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPois = useMemo(() => {
    if (!searchTerm) {
      return [];
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return allPois.filter(
      poi =>
        poi.name.toLowerCase().includes(lowercasedTerm) ||
        poi.category.toLowerCase().includes(lowercasedTerm) ||
        poi.description.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm, allPois]);

  const groupedPois = useMemo(() => {
    const poisToGroup = searchTerm ? filteredPois : allPois;
    return poisToGroup.reduce((acc, poi) => {
      if (!acc[poi.category]) {
        acc[poi.category] = [];
      }
      acc[poi.category].push(poi);
      return acc;
    }, {} as Record<string, POI[]>);
  }, [filteredPois, allPois, searchTerm]);

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full flex flex-col animation-fade-in">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center gap-2">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search stages, food, services..."
            className="pl-10"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            autoFocus
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="h-5 w-5 text-muted-foreground" />
            </button>
          )}
        </div>
      </header>

      <ScrollArea className="flex-grow">
        <div className="p-4 space-y-6">
          {!searchTerm && recentPois.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-muted-foreground px-2 mb-2">Recent Searches</h2>
              <div className="space-y-1">
                {recentPois.map(poi => (
                  <button
                    key={`recent-${poi.id}`}
                    onClick={() => onSelectPoi(poi.id)}
                    className="w-full flex items-center gap-4 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-neutral-800"
                  >
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium">{poi.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {Object.entries(groupedPois).map(([category, pois]) => (
            <div key={category}>
              <h2 className="text-sm font-semibold text-muted-foreground px-2 mb-2">{category}</h2>
              <div className="space-y-1">
                {pois.map(poi => (
                   <button
                    key={poi.id}
                    onClick={() => onSelectPoi(poi.id)}
                    className="w-full flex items-center gap-4 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-neutral-800"
                  >
                    <div className="p-2 bg-slate-200 dark:bg-neutral-800 rounded-md">
                        <poi.icon className="w-5 h-5" style={{ color: poi.iconColor }} />
                    </div>
                    <div className="text-left">
                        <p className="font-semibold">{poi.name}</p>
                        <p className="text-xs text-muted-foreground">{poi.description.substring(0, 40)}...</p>
                    </div>
                   </button>
                ))}
              </div>
            </div>
          ))}

          {searchTerm && filteredPois.length === 0 && (
             <div className="text-center pt-20">
                <h3 className="text-lg font-semibold">No Results Found</h3>
                <p className="text-muted-foreground">Your search for "{searchTerm}" did not return any results.</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
