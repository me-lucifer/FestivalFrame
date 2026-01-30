'use client';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

type ReportStep3ScreenProps = {
  onBack: () => void;
  onSubmit: (note?: string) => void;
};

export function ReportStep3Screen({ onBack, onSubmit }: ReportStep3ScreenProps) {
  const [note, setNote] = useState('');

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-center flex-grow -ml-8">Add Details</h1>
      </header>
      <div className="p-4 space-y-6">
        <div>
          <Label htmlFor="report-note">Optional Note</Label>
          <Textarea 
            id="report-note" 
            placeholder="Add any extra details here..." 
            className="mt-2 min-h-[120px]"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <p className="text-xs text-muted-foreground mt-2">Your report is anonymous.</p>
        </div>
        <Button onClick={() => onSubmit(note)} size="lg" className="w-full">Submit Report</Button>
      </div>
    </div>
  );
}
