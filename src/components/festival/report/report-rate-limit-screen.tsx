'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ReportRateLimitScreenProps = {
  onBackToMap: () => void;
  lastReportTimestamp: number;
};

function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function ReportRateLimitScreen({ onBackToMap, lastReportTimestamp }: ReportRateLimitScreenProps) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
        const expiryTime = lastReportTimestamp + 2 * 60 * 1000;
        const difference = expiryTime - Date.now();
        return Math.max(0, Math.ceil(difference / 1000));
    }
    
    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      const left = calculateTimeLeft();
      if (left === 0) {
        onBackToMap();
      }
      setTimeLeft(left);
    }, 1000);

    return () => clearInterval(interval);
  }, [lastReportTimestamp, onBackToMap]);

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full flex flex-col">
      <header className="sticky top-0 z-10 p-4 pt-8 bg-background/80 backdrop-blur-sm border-b flex items-center">
        <button onClick={onBackToMap} className="p-2 -ml-2">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-center flex-grow -ml-8">Rate Limit Active</h1>
      </header>
      <div className="flex-grow flex flex-col items-center justify-center text-center p-8 animation-fade-in">
        <div className="p-4 bg-yellow-100 dark:bg-yellow-900/50 rounded-full mb-6">
            <Timer className="w-12 h-12 text-yellow-500" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Too many reports</h1>
        <p className="text-muted-foreground mb-6">Please wait before sending another report to prevent spam.</p>
        <div className="text-4xl font-bold font-mono my-4 text-primary">
            {formatTime(timeLeft)}
        </div>
        <p className="text-muted-foreground text-sm">Time remaining</p>
      </div>
      <div className="p-4">
        <Button onClick={onBackToMap} size="lg" className="w-full">
          Back to Map
        </Button>
      </div>
    </div>
  );
}
