'use client';

import { useEffect, useState } from 'react';

interface TimerProps {
  duration: number;
  onComplete: () => void;
  isRunning: boolean;
  key: number;
}

export function Timer({ duration, onComplete, isRunning }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (!isRunning) return;

    setTimeLeft(duration);

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          clearInterval(interval);
          onComplete();
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [duration, isRunning, onComplete]);

  const progress = (timeLeft / duration) * 100;
  const isLow = timeLeft <= duration * 0.3;

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-600">
          Temps restant
        </span>
        <span
          className={`text-2xl font-bold tabular-nums ${
            isLow ? 'text-red-500' : 'text-slate-800'
          }`}
        >
          {Math.ceil(timeLeft)}s
        </span>
      </div>
      <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-100 ease-linear ${
            isLow ? 'bg-red-500' : 'bg-indigo-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
