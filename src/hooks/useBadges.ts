'use client';
import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { EarnedBadge } from '@/lib/types';
import { preloadedBadges } from '@/lib/constants';
import { playCelebration } from '@/lib/audio';

export function useBadges() {
  const [earnedBadges, setEarnedBadges] = useState<EarnedBadge[]>([]);
  const [newBadge, setNewBadge] = useState<string | null>(null);

  const loadBadges = useCallback(async (childProfileId: string) => {
    const { data } = await supabase.from('earned_badges').select('*').eq('child_profile_id', childProfileId);
    setEarnedBadges(data || []);
  }, []);

  function isEarned(badgeId: string) {
    return earnedBadges.some((b) => b.badge_id === badgeId);
  }

  async function checkAndAward(childProfileId: string, stats: { streak: number; totalSessions: number; prCount: number }) {
    for (const badge of preloadedBadges) {
      if (isEarned(badge.id)) continue;
      let earned = false;
      switch (badge.requirement_type) {
        case 'streakDays': earned = stats.streak >= badge.requirement_value; break;
        case 'totalSessions': earned = stats.totalSessions >= badge.requirement_value; break;
        case 'personalRecords': earned = stats.prCount >= badge.requirement_value; break;
      }
      if (earned) {
        const { data } = await supabase.from('earned_badges').insert({ child_profile_id: childProfileId, badge_id: badge.id }).select().single();
        if (data) {
          setEarnedBadges((prev) => [...prev, data]);
          setNewBadge(badge.name);
          playCelebration();
        }
      }
    }
  }

  return { earnedBadges, newBadge, loadBadges, isEarned, checkAndAward, clearNewBadge: () => setNewBadge(null) };
}
