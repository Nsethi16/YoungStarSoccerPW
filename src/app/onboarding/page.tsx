'use client';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { SHORT_DAY_NAMES } from '@/lib/constants';

export default function OnboardingPage() {
  const { createChildProfile } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState(8);
  const [teamName, setTeamName] = useState('');
  const [practiceDays, setPracticeDays] = useState<Set<number>>(new Set([2, 4]));

  function toggleDay(day: number) {
    if (day === 0) return;
    const next = new Set(practiceDays);
    next.has(day) ? next.delete(day) : next.add(day);
    setPracticeDays(next);
  }

  async function finish() {
    await createChildProfile(childName, childAge, teamName, Array.from(practiceDays).sort());
    router.push('/dashboard');
  }

  return (
    <div className="min-h-screen flex flex-col p-6 max-w-md mx-auto">
      {/* Progress */}
      <div className="flex gap-2 mb-8 mt-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-green-500' : 'bg-gray-200'}`} />
        ))}
      </div>

      <div className="flex-1">
        {step === 0 && (
          <div className="space-y-6">
            <div className="text-center"><span className="text-6xl">⚽</span><h2 className="text-2xl font-bold mt-3">Who&apos;s the young star?</h2></div>
            <input type="text" placeholder="Player Name" value={childName} onChange={(e) => setChildName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-green-500" />
            <div>
              <label className="text-sm font-semibold text-gray-600">Age</label>
              <div className="flex gap-2 mt-2">
                {[7, 8, 9, 10].map((age) => (
                  <button key={age} onClick={() => setChildAge(age)}
                    className={`flex-1 py-2 rounded-lg font-bold ${childAge === age ? 'bg-green-500 text-white' : 'bg-gray-100'}`}>{age}</button>
                ))}
              </div>
            </div>
            <input type="text" placeholder="Team Name (optional)" value={teamName} onChange={(e) => setTeamName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center"><span className="text-5xl">📅</span><h2 className="text-2xl font-bold mt-3">When does the team practice?</h2>
              <p className="text-gray-500 text-sm mt-1">We&apos;ll build training around these days</p></div>
            <div className="grid grid-cols-4 gap-3">
              {SHORT_DAY_NAMES.map((name, i) => (
                <button key={i} onClick={() => toggleDay(i)} disabled={i === 0}
                  className={`py-3 rounded-xl text-center transition-all ${i === 0 ? 'bg-gray-100 text-gray-400' : practiceDays.has(i) ? 'bg-green-500 text-white ring-2 ring-green-300' : 'bg-gray-100'}`}>
                  <div className="font-bold text-sm">{name}</div>
                  <div className="text-[10px] mt-0.5">{i === 0 ? 'Rest' : practiceDays.has(i) ? 'Practice' : 'Training'}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 text-center">
            <span className="text-6xl">⭐</span>
            <h2 className="text-2xl font-bold">All set, {childName}!</h2>
            <div className="text-left space-y-3 bg-green-50 rounded-xl p-4">
              {['Personalized weekly training plan', 'Guided sessions with audio coaching', 'Track progress and earn badges', 'Weather-smart indoor alternatives'].map((f) => (
                <div key={f} className="flex items-center gap-2 text-green-700"><span>✅</span><span className="text-sm">{f}</span></div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between mt-8 pb-4">
        {step > 0 ? <button onClick={() => setStep(step - 1)} className="text-gray-500 font-semibold">Back</button> : <div />}
        <button onClick={() => step === 2 ? finish() : setStep(step + 1)}
          disabled={step === 0 && !childName}
          className="px-8 py-3 rounded-xl bg-green-500 text-white font-bold disabled:bg-gray-300">
          {step === 2 ? "Let's Go! ⚽" : 'Next'}
        </button>
      </div>
    </div>
  );
}
