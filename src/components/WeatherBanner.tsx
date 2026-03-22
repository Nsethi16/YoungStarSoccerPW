'use client';
import { WeatherData } from '@/lib/types';

export default function WeatherBanner({ weather, onSwitchIndoor }: { weather: WeatherData | null; onSwitchIndoor?: () => void }) {
  if (!weather) return null;
  return (
    <div className={`rounded-xl p-4 flex items-center gap-3 ${weather.is_safe_for_outdoor ? 'bg-green-50' : 'bg-orange-50'}`}>
      <span className="text-3xl">{weather.icon}</span>
      <div className="flex-1">
        <p className="font-semibold text-sm">{weather.temperature}°F — {weather.description}</p>
        <p className={`text-xs ${weather.is_safe_for_outdoor ? 'text-green-600' : 'text-red-500'}`}>
          {weather.is_safe_for_outdoor ? 'Great conditions for training!' : 'Outdoor conditions not ideal — indoor plan ready!'}
        </p>
      </div>
      {!weather.is_safe_for_outdoor && onSwitchIndoor && (
        <button onClick={onSwitchIndoor} className="bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg">Switch</button>
      )}
    </div>
  );
}
