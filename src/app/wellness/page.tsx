'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useWellness } from '@/hooks/useWellness';
import BodyMap from '@/components/BodyMap';
import Navigation from '@/components/Navigation';
import { SorenessArea } from '@/lib/types';

export default function WellnessPage() {
  const { childProfile } = useAuth();
  const { todayLog, loadWellness, saveLog } = useWellness();
  const [sleep, setSleep] = useState(8);
  const [water, setWater] = useState(4);
  const [energy, setEnergy] = useState(3);
  const [soreness, setSoreness] = useState<SorenessArea[]>([]);
  const [saved, setSaved] = useState(false);

  const energyEmojis = ['😴', '😕', '😐', '😊', '🔥'];

  useEffect(() => {
    if (childProfile) loadWellness(childProfile.id);
  }, [childProfile, loadWellness]);

  useEffect(() => {
    if (todayLog) {
      setSleep(todayLog.sleep_hours);
      setWater(todayLog.water_glasses);
      setEnergy(todayLog.energy_level);
      setSoreness(todayLog.soreness_areas);
    }
  }, [todayLog]);

  function handleSave() {
    if (!childProfile) return;
    saveLog(childProfile.id, { sleep_hours: sleep, water_glasses: water, energy_level: energy, soreness_areas: soreness });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="pb-20 max-w-lg mx-auto">
      <div className="p-4"><h1 className="text-xl font-bold">❤️ Wellness Check-in</h1></div>
      <div className="px-4 space-y-4">
        {/* Sleep */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-bold mb-2">😴 Sleep Last Night</h3>
          <div className="flex items-center gap-3">
            <span className={`text-2xl font-bold ${sleep >= 8 ? 'text-green-600' : 'text-orange-500'}`}>{sleep}h</span>
            <input type="range" min="4" max="12" step="0.5" value={sleep} onChange={(e) => setSleep(parseFloat(e.target.value))}
              className="flex-1 accent-blue-500" />
          </div>
        </div>

        {/* Water */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-bold mb-2">💧 Water Today</h3>
          <p className={`text-2xl font-bold ${water >= 6 ? 'text-green-600' : 'text-orange-500'}`}>{water} glasses</p>
          <div className="flex gap-1 mt-2">
            {Array.from({ length: 10 }, (_, i) => (
              <button key={i} onClick={() => setWater(i + 1)} className="text-xl">
                {i < water ? '💧' : '○'}
              </button>
            ))}
          </div>
        </div>

        {/* Energy */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-bold mb-2">⚡ Energy Level</h3>
          <div className="flex gap-3 justify-center">
            {[1, 2, 3, 4, 5].map((level) => (
              <button key={level} onClick={() => setEnergy(level)}
                className={`text-center p-2 rounded-xl transition-all ${energy === level ? 'bg-green-100 scale-110' : ''}`}>
                <span className="text-2xl">{energyEmojis[level - 1]}</span>
                <div className="text-xs mt-0.5">{level}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Body Map */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-bold mb-1">🦵 Any Soreness?</h3>
          <p className="text-xs text-gray-500 mb-3">Tap areas that feel sore</p>
          <BodyMap areas={soreness} onChange={setSoreness} />
        </div>

        <button onClick={handleSave}
          className={`w-full py-3 rounded-xl font-bold text-white transition-colors ${saved ? 'bg-green-500' : 'bg-blue-500'}`}>
          {saved ? '✅ Saved!' : '💾 Save Check-in'}
        </button>
      </div>
      <Navigation />
    </div>
  );
}
