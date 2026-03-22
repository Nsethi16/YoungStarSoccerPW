import { WeatherData } from './types';

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
  if (!apiKey || apiKey === 'YOUR_KEY') {
    return { temperature: 72, condition: 'clear', description: 'Weather unavailable — configure API key', icon: '☀️', is_safe_for_outdoor: true };
  }
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`);
    const data = await res.json();
    const main = data.weather?.[0]?.main?.toLowerCase() || 'clear';
    const temp = data.main?.temp || 72;
    const conditionMap: Record<string, { icon: string; condition: string }> = {
      clear: { icon: '☀️', condition: 'clear' },
      clouds: { icon: '☁️', condition: 'clouds' },
      rain: { icon: '🌧️', condition: 'rain' },
      drizzle: { icon: '🌧️', condition: 'rain' },
      snow: { icon: '❄️', condition: 'snow' },
      thunderstorm: { icon: '⛈️', condition: 'thunderstorm' },
    };
    const mapped = conditionMap[main] || { icon: '☁️', condition: 'other' };
    const isSafe = mapped.condition !== 'thunderstorm' && mapped.condition !== 'snow' && mapped.condition !== 'rain' && temp > 32 && temp < 95;
    return {
      temperature: Math.round(temp),
      condition: mapped.condition,
      description: data.weather?.[0]?.description || 'Unknown',
      icon: mapped.icon,
      is_safe_for_outdoor: isSafe,
    };
  } catch {
    return { temperature: 72, condition: 'clear', description: 'Unable to fetch weather', icon: '☀️', is_safe_for_outdoor: true };
  }
}
