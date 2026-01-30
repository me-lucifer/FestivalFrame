import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const mapImage = PlaceHolderImages.find(p => p.id === 'festival-map');

export function MapView() {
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
      <div className="absolute top-0 left-0 p-4">
        <h1 className="text-2xl font-bold text-white shadow-black/50 [text-shadow:0_1px_3px_var(--tw-shadow-color)]">
          Live Map
        </h1>
      </div>
    </div>
  );
}
