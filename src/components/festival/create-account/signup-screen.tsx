'use client';

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type SignupScreenProps = {
    onContinue: () => void;
    onBack: () => void;
};

export function SignupScreen({ onContinue, onBack }: SignupScreenProps) {
  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
        <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
            <button onClick={onBack} className="p-2 -ml-2">
                <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl font-bold text-center flex-grow -ml-8">Create Account</h1>
        </header>
        <div className="p-4 md:p-8">
            <Card className="shadow-none border-0">
                <CardHeader className="text-center">
                    <CardTitle>Sign Up with Email</CardTitle>
                    <CardDescription>Enter your details to create an account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="casey@example.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="••••••••" />
                    </div>
                    <Button onClick={onContinue} className="w-full" size="lg">Continue</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
