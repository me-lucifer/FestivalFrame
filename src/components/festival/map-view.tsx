import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

const mapImage = PlaceHolderImages.find(p => p.id === 'festival-map');

type MapViewProps = {
  isLocationPermissionGranted: boolean;
};

export function MapView({ isLocationPermissionGranted }: MapViewProps) {
  return (
    <div className="relative w-full h-full">
      {mapImage ? (
        <Image
          src={mapImage.imageUrl}
          alt={mapImage.description}
          data-ai-hint={mapImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      ) : (
        <div className="flex items-center justify-center h-full bg-muted">
          <p>Map not available</p>
        </div>
      )}
      <div className="absolute top-0 left-0 right-0 p-4 space-y-4">
        <h1 className="text-2xl font-bold text-white shadow-black/50 [text-shadow:0_1px_3px_var(--tw-shadow-color)] text-center">
          Live Map
        </h1>
        {!isLocationPermissionGranted && (
            <Alert variant="default" className="bg-background/80 backdrop-blur-sm shadow-lg">
                <MapPin className="h-5 w-5" />
                <AlertTitle className="font-bold">Find Your Friends</AlertTitle>
                <AlertDescription className="text-foreground/80">
                    Enable location services to see your position on the map.
                </AlertDescription>
                 <Button size="sm" className="mt-3 w-full">Enable Location</Button>
            </Alert>
        )}
      </div>
    </div>
  );
}
