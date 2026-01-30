'use client';

import { ArrowLeft, LifeBuoy, Users, Search } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import type { ReportType } from '../../festival-app';

type ReportStep1ScreenProps = {
  onBack: () => void;
  onSelectType: (type: ReportType) => void;
};

const reportTypes: { type: ReportType; icon: React.ElementType }[] = [
  { type: 'Help Needed', icon: LifeBuoy },
  { type: 'Crowd Danger', icon: Users },
  { type: 'Lost/Found', icon: Search },
];

export function ReportStep1Screen({ onBack, onSelectType }: ReportStep1ScreenProps) {
  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-center flex-grow -ml-8">Report a Problem</h1>
      </header>
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">What's going on?</h2>
        <p className="text-muted-foreground">Select the type of issue you're encountering.</p>
      </div>
      <div className="px-4 md:px-8 space-y-4">
        {reportTypes.map(({ type, icon: Icon }) => (
          <Card key={type} onClick={() => onSelectType(type)} className="shadow-md hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center gap-4 p-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">{type}</CardTitle>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
