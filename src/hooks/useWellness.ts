'use client';
import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { WellnessLog, SorenessArea } from '@/lib/types';
import { WELLNESS } from '@/lib/constants';

interface WellnessAlert {
  type: string;
  message: string;
  recommendation: string;
}

export function useWellness() {
  const [todayLog, setTodayLog] = useState<WellnessLog | null>(null);
  const [recentLogs, setRecentLogs] = useState<WellnessLog[]>([]);
  const [alerts, setAlerts] = useState<WellnessAlert[]>([]);
  const [loading, setLoading] = useState(false);

  const loadWellness = useCallback(async (childProfileId: string) => {
    setLoading(true);
    const today = new Date().toISOString().split('T')[0];
    const [todayRes, recentRes] = await Promise.all([
      supabase.from('wellness_logs').select('*').eq('child_profile_id', childProfileId).eq('date', today).limit(1).single(),
      supabase.from('wellness_logs').select('*').eq('child_profile_id', childProfileId).order('date', { ascending: false }).limit(14),
    ]);
    setTodayLog(todayRes.data);
    const logs = recentRes.data || [];
    setRecentLogs(logs);
    checkAlerts(logs);
    setLoading(false);
  }, []);

  async function saveLog(childProfileId: string, log: Partial<WellnessLog>) {
    const today = new Date().toISOString().split('T')[0];
    const payload = { ...log, child_profile_id: childProfileId, date: today };
    const { data } = await supabase.from('wellness_logs').upsert(payload, { onConflict: 'child_profile_id,date' }).select().single();
    if (data) {
      setTodayLog(data);
      await loadWellness(childProfileId);
    }
  }

  function checkAlerts(logs: WellnessLog[]) {
    const newAlerts: WellnessAlert[] = [];
    const recent = logs.slice(0, 3);
    if (recent.length < 2) { setAlerts([]); return; }

    const lowSleep = recent.filter((l) => l.sleep_hours < WELLNESS.MIN_HEALTHY_SLEEP_HOURS);
    if (lowSleep.length >= 2) {
      newAlerts.push({ type: 'lowSleep', message: `${lowSleep.length} of last ${recent.length} nights had less than ${WELLNESS.MIN_HEALTHY_SLEEP_HOURS}h sleep`, recommendation: 'Consider an earlier bedtime. Good sleep helps muscles recover.' });
    }

    const lowEnergy = recent.filter((l) => l.energy_level <= WELLNESS.LOW_ENERGY_THRESHOLD);
    if (lowEnergy.length >= 2) {
      newAlerts.push({ type: 'lowEnergy', message: `Energy has been low for ${lowEnergy.length} recent days`, recommendation: 'Make sure they are eating well and staying hydrated.' });
    }

    const lowWater = recent.filter((l) => l.water_glasses < WELLNESS.MIN_HEALTHY_WATER_GLASSES);
    if (lowWater.length >= 2) {
      newAlerts.push({ type: 'dehydration', message: `Water intake below ${WELLNESS.MIN_HEALTHY_WATER_GLASSES} glasses on ${lowWater.length} recent days`, recommendation: 'Encourage drinking water throughout the day.' });
    }

    setAlerts(newAlerts);
  }

  return { todayLog, recentLogs, alerts, loading, loadWellness, saveLog };
}
