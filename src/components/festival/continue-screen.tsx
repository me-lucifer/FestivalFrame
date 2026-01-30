'use client';

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, User, UserPlus } from "lucide-react";

type ContinueScreenProps = {
    onBack: () => void;
    onGuest: () => void;
    onCreateAccount: () => void;
};

export function ContinueScreen({ onBack, onGuest, onCreateAccount }: ContinueScreenProps) {
  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
        <button onClick={onBack} className="p-2 -ml-2">
            <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-center flex-grow -ml-8">Synergy Fest</h1>
      </header>
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">How would you like to continue?</h2>
        <p className="text-muted-foreground">Create an account to connect with friends and save your schedule.</p>
      </div>
      <div className="px-4 md:px-8 space-y-4">
        <Card onClick={onGuest} className="shadow-md hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center gap-4 p-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                   <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                   <CardTitle className="text-lg">Continue as Guest</CardTitle>
                   <CardDescription>Explore the festival map and lineup.</CardDescription>
                </div>
            </CardHeader>
        </Card>
        <Card onClick={onCreateAccount} className="shadow-md hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center gap-4 p-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                   <UserPlus className="h-6 w-6 text-accent" />
                </div>
                <div>
                   <CardTitle className="text-lg">Create Account</CardTitle>
                   <CardDescription>Get the full experience.</CardDescription>
                </div>
            </CardHeader>
        </Card>
      </div>
    </div>
  );
}
