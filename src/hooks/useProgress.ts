'use client';
import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { ProgressRecord, SessionLog, DrillResult, Drill } from '@/lib/types';
import { announcePersonalRecord } from '@/lib/audio';

export function useProgress() {
  const [records, setRecords] = useState<ProgressRecord[]>([]);
  const [sessionLogs, setSessionLogs] = useState<SessionLog[]>([]);
  const [personalRecords, setPersonalRecords] = useState<Record<string, ProgressRecord>>({});
  const [newPR, setNewPR] = useState<ProgressRecord | null>(null);
  const [loading, setLoading] = useState(false);

  const loadProgress = useCallback(async (childProfileId: string) => {
    setLoading(true);
    const [recRes, logRes] = await Promise.all([
      supabase.from('progress_records').select('*').eq('child_profile_id', childProfileId).order('date', { ascending: false }).limit(100),
      supabase.from('session_logs').select('*').eq('child_profile_id', childProfileId).order('date', { ascending: false }).limit(100),
    ]);
    const recs = recRes.data || [];
    setRecords(recs);
    setSessionLogs(logRes.data || []);

    const prs: Record<string, ProgressRecord> = {};
    recs.filter((r) => r.is_personal_record).forEach((r) => {
      if (!prs[r.drill_id]) prs[r.drill_id] = r;
    });
    setPersonalRecords(prs);
    setLoading(false);
  }, []);

  async function logResult(childProfileId: string, drill: Drill, value: number) {
    if (!drill.measurable_type) return;

    const isLowerBetter = drill.measurable_type === 'Sprint Time';
    const currentBest = personalRecords[drill.id];
    let isPR = !currentBest;
    if (currentBest) {
      isPR = isLowerBetter ? value < currentBest.value : value > currentBest.value;
    }

    const record: Omit<ProgressRecord, 'id'> = {
      child_profile_id: childProfileId, drill_id: drill.id, drill_name: drill.name,
      measurable_type: drill.measurable_type, value, is_personal_record: isPR,
      date: new Date().toISOString(),
    };

    const { data } = await supabase.from('progress_records').insert(record).select().single();
    if (data) {
      setRecords((prev) => [data, ...prev]);
      if (isPR) {
        setPersonalRecords((prev) => ({ ...prev, [drill.id]: data }));
        setNewPR(data);
        announcePersonalRecord();
      }
    }
  }

  async function saveSessionLog(childProfileId: string, planId: string, dayOfWeek: number, results: DrillResult[], durationMinutes: number) {
    const log: Omit<SessionLog, 'id'> = {
      child_profile_id: childProfileId, training_plan_id: planId,
      day_of_week: dayOfWeek, drills_completed: results.filter((r) => r.completed).length,
      total_drills: results.length, duration_minutes: durationMinutes,
      date: new Date().toISOString(), drill_results: results,
    };
    const { data } = await supabase.from('session_logs').insert(log).select().single();
    if (data) setSessionLogs((prev) => [data, ...prev]);
  }

  function weekOverWeekData(drillId: string) {
    const drillRecs = records.filter((r) => r.drill_id === drillId).reverse();
    const grouped: Record<number, number[]> = {};
    drillRecs.forEach((r) => {
      const week = getWeekNumber(new Date(r.date));
      if (!grouped[week]) grouped[week] = [];
      grouped[week].push(r.value);
    });
    return Object.entries(grouped).map(([week, values]) => ({
      week: `Wk ${week}`,
      value: values.reduce((a, b) => a + b, 0) / values.length,
    })).slice(-8);
  }

  return { records, sessionLogs, personalRecords, newPR, loading, loadProgress, logResult, saveSessionLog, weekOverWeekData, clearNewPR: () => setNewPR(null) };
}

function getWeekNumber(date: Date): number {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const week1 = new Date(d.getFullYear(), 0, 4);
  return 1 + Math.round(((d.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
}
