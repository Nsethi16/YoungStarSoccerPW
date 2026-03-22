'use client';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { SHORT_DAY_NAMES } from '@/lib/constants';
import Navigation from '@/components/Navigation';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { childProfile, updateChildProfile, signOut } = useAuth();
  const router = useRouter();
  const [practiceDays, setPracticeDays] = useState<Set<number>>(new Set(childProfile?.team_practice_days || []));
  const [saved, setSaved] = useState(false);

  function toggleDay(day: number) {
    if (day === 0) return;
    const next = new Set(practiceDays);
    next.has(day) ? next.delete(day) : next.add(day);
    setPracticeDays(next);
  }

  async function saveDays() {
    await updateChildProfile({ team_practice_days: Array.from(practiceDays).sort() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function handleSignOut() {
    await signOut();
    router.push('/login');
  }

  return (
    <div className="pb-20 max-w-lg mx-auto">
      <div className="p-4"><h1 className="text-xl font-bold">⚙️ Settings</h1></div>
      <div className="px-4 space-y-4">
        {/* Player info */}
        {childProfile && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold mb-2">Player Profile</h3>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-2xl">⚽</div>
              <div><p className="font-bold">{childProfile.name}</p><p className="text-xs text-gray-500">Age {childProfile.age} • {childProfile.team_name || 'No team'}</p></div>
            </div>
          </div>
        )}

        {/* Practice days */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-bold mb-3">Team Practice Days</h3>
          <div className="grid grid-cols-4 gap-2">
            {SHORT_DAY_NAMES.map((name, i) => (
              <button key={i} onClick={() => toggleDay(i)} disabled={i === 0}
                className={`py-2 rounded-lg text-sm font-bold transition-all ${i === 0 ? 'bg-gray-100 text-gray-400' : practiceDays.has(i) ? 'bg-green-500 text-white' : 'bg-gray-100'}`}>
                {name}
              </button>
            ))}
          </div>
          <button onClick={saveDays} className={`w-full mt-3 py-2 rounded-xl font-bold text-white ${saved ? 'bg-green-500' : 'bg-blue-500'}`}>
            {saved ? '✅ Saved!' : 'Save Schedule'}
          </button>
        </div>

        {/* Sign out */}
        <button onClick={handleSignOut} className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-bold">Sign Out</button>
      </div>
      <Navigation />
    </div>
  );
}
