'use client';

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Map, Users, Milestone, Flame, Sun, Moon } from "lucide-react";

type MapLayersProps = {
  showPois: boolean;
  onShowPoisChange: (checked: boolean) => void;
  showFriends: boolean;
  onShowFriendsChange: (checked: boolean) => void;
  showZones: boolean;
  onShowZonesChange: (checked: boolean) => void;
  mapMode: 'day' | 'night';
  onMapModeChange: (mode: 'day' | 'night') => void;
};

export function MapLayers({
  showPois,
  onShowPoisChange,
  showFriends,
  onShowFriendsChange,
  showZones,
  onShowZonesChange,
  mapMode,
  onMapModeChange,
}: MapLayersProps) {
  return (
    <div className="bg-card rounded-t-2xl p-6">
      <h3 className="text-lg font-bold mb-6 text-center">Map Layers</h3>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <Label htmlFor="pois-toggle" className="flex items-center gap-3 font-semibold">
            <Map className="w-5 h-5 text-muted-foreground" />
            <span>Points of Interest</span>
          </Label>
          <Switch id="pois-toggle" checked={showPois} onCheckedChange={onShowPoisChange} />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="friends-toggle" className="flex items-center gap-3 font-semibold">
            <Users className="w-5 h-5 text-muted-foreground" />
            <span>Friends</span>
          </Label>
          <Switch id="friends-toggle" checked={showFriends} onCheckedChange={onShowFriendsChange} />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="zones-toggle" className="flex items-center gap-3 font-semibold">
            <Milestone className="w-5 h-5 text-muted-foreground" />
            <span>Zones</span>
          </Label>
          <Switch id="zones-toggle" checked={showZones} onCheckedChange={onShowZonesChange} />
        </div>
        <div className="flex items-center justify-between opacity-60">
          <Label htmlFor="crowd-toggle" className="flex items-center gap-3 font-semibold cursor-not-allowed">
            <Users className="w-5 h-5 text-muted-foreground" />
            <span>Crowd Density</span>
          </Label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">Coming soon</span>
            <Switch id="crowd-toggle" disabled />
          </div>
        </div>
        <div className="flex items-center justify-between opacity-60">
          <Label htmlFor="heatmap-toggle" className="flex items-center gap-3 font-semibold cursor-not-allowed">
            <Flame className="w-5 h-5 text-muted-foreground" />
            <span>Heatmap</span>
          </Label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">Coming soon</span>
            <Switch id="heatmap-toggle" disabled />
          </div>
        </div>
        <Separator className="my-4" />
        <div className="flex items-center justify-between">
          <Label htmlFor="day-night-toggle" className="flex items-center gap-3 font-semibold">
            {mapMode === 'day' ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-blue-400" />}
            <span>{mapMode === 'day' ? 'Day' : 'Night'} Mode</span>
          </Label>
          <Switch
            id="day-night-toggle"
            checked={mapMode === 'night'}
            onCheckedChange={(checked) => onMapModeChange(checked ? 'night' : 'day')}
          />
        </div>
      </div>
    </div>
  );
}
