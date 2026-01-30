import { IphoneFrame } from "@/components/iphone-frame";
import { FestivalApp } from "@/components/festival-app";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-background p-2 md:p-4">
      <IphoneFrame>
        <FestivalApp />
      </IphoneFrame>
    </main>
  );
}
