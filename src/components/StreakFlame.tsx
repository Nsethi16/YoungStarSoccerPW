'use client';
export default function StreakFlame({ streak }: { streak: number }) {
  const isActive = streak >= 3;
  return (
    <div className="flex flex-col items-center">
      <span className={`text-4xl ${isActive ? '' : 'grayscale opacity-30'}`}>
        {streak >= 30 ? '💜' : streak >= 7 ? '🔥' : isActive ? '🔥' : '🔥'}
      </span>
      <span className="text-xs font-bold mt-1">{streak} day{streak !== 1 ? 's' : ''}</span>
    </div>
  );
}
