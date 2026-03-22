'use client';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useBadges } from '@/hooks/useBadges';
import { preloadedBadges, getTodayChallenge } from '@/lib/constants';
import Navigation from '@/components/Navigation';

export default function BadgesPage() {
  const { childProfile } = useAuth();
  const { loadBadges, isEarned } = useBadges();
  const challenge = getTodayChallenge();

  useEffect(() => {
    if (childProfile) loadBadges(childProfile.id);
  }, [childProfile, loadBadges]);

  const earned = preloadedBadges.filter((b) => isEarned(b.id));
  const locked = preloadedBadges.filter((b) => !isEarned(b.id));

  return (
    <div className="pb-20 max-w-lg mx-auto">
      <div className="p-4"><h1 className="text-xl font-bold">🏆 Badges & Trophies</h1></div>
      <div className="px-4 space-y-4">
        {/* Daily Challenge */}
        <div className="bg-purple-50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><span className="text-xl">⚡</span><h3 className="font-bold">Daily Challenge</h3></div>
          <p className="text-sm text-gray-700">{challenge.description}</p>
        </div>

        {/* Earned */}
        {earned.length > 0 && (
          <div>
            <h3 className="font-bold mb-3">🏆 Earned</h3>
            <div className="grid grid-cols-3 gap-3">
              {earned.map((b) => (
                <div key={b.id} className="bg-yellow-50 rounded-xl p-3 text-center">
                  <span className="text-3xl">{b.icon}</span>
                  <p className="text-xs font-bold mt-1">{b.name}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locked */}
        <div>
          <h3 className="font-bold mb-3">🔒 Keep Going!</h3>
          <div className="grid grid-cols-3 gap-3">
            {locked.map((b) => (
              <div key={b.id} className="bg-gray-50 rounded-xl p-3 text-center opacity-60">
                <span className="text-3xl grayscale">{b.icon}</span>
                <p className="text-xs font-bold mt-1">{b.name}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Navigation />
    </div>
  );
}
