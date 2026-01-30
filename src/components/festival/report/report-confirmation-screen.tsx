'use client';

import { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

type ReportConfirmationScreenProps = {
  onDone: () => void;
};

export function ReportConfirmationScreen({ onDone }: ReportConfirmationScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDone();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full flex flex-col items-center justify-center text-center p-8 animation-fade-in">
      <CheckCircle className="w-16 h-16 text-green-500 mb-6" />
      <h1 className="text-2xl font-bold mb-2">Report Submitted</h1>
      <p className="text-muted-foreground">Thank you for helping keep Synergy Fest safe. Help is on the way.</p>
    </div>
  );
}
