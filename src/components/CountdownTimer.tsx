'use client';
import { formatTimer } from '@/lib/constants';

export default function CountdownTimer({ seconds, isActive }: { seconds: number; isActive: boolean }) {
  const color = seconds <= 3 ? 'text-red-500' : seconds <= 10 ? 'text-orange-500' : 'text-green-600';
  return (
    <div className="flex flex-col items-center">
      <div className={`relative w-32 h-32 rounded-full border-4 ${seconds <= 3 ? 'border-red-300' : seconds <= 10 ? 'border-orange-300' : 'border-green-300'} flex items-center justify-center ${isActive ? 'animate-pulse' : ''}`}>
        <span className={`text-4xl font-mono font-bold ${color}`}>{formatTimer(seconds)}</span>
      </div>
      {seconds <= 3 && seconds > 0 && <p className="text-sm text-orange-500 mt-2 font-semibold">Get Ready!</p>}
    </div>
  );
}
