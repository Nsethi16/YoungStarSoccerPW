'use client';
import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { TrainingPlan, TrainingDay, PlannedDrill, Drill } from '@/lib/types';
import { allDrills, indoorDrills, getDrillById } from '@/lib/drills';
import { TRAINING, getStartOfWeek } from '@/lib/constants';

export function useTraining() {
  const [plan, setPlan] = useState<TrainingPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const loadPlan = useCallback(async (childProfileId: string, practiceDays: number[]) => {
    setLoading(true);
    const weekStart = getStartOfWeek().toISOString().split('T')[0];
    const { data } = await supabase.from('training_plans')
      .select('*').eq('child_profile_id', childProfileId)
      .gte('week_start_date', weekStart).order('week_start_date', { ascending: false }).limit(1).single();

    if (data) {
      setPlan(data);
    } else {
      const newPlan = generatePlan(childProfileId, practiceDays);
      const { data: saved } = await supabase.from('training_plans').insert(newPlan).select().single();
      if (saved) setPlan(saved);
    }
    setLoading(false);
  }, []);

  function generatePlan(childProfileId: string, practiceDays: number[]): Omit<TrainingPlan, 'id'> {
    const weekStart = getStartOfWeek().toISOString().split('T')[0];
    const outdoor = allDrills.filter((d) => !d.is_indoor);
    const categories = ['Speed', 'Shooting', 'Dribbling', 'Ball Mastery', 'Passing'];
    const days: TrainingDay[] = [];

    for (let dow = 0; dow < 7; dow++) {
      let type: TrainingDay['type'];
      let drillCount: number;
      if (dow === TRAINING.REST_DAY_OF_WEEK) { type = 'restDay'; drillCount = 0; }
      else if (practiceDays.includes(dow)) { type = 'teamPractice'; drillCount = TRAINING.DRILLS_PER_PRACTICE_DAY; }
      else { type = 'offDay'; drillCount = TRAINING.DRILLS_PER_OFF_DAY; }

      const drills: PlannedDrill[] = [];
      for (let i = 0; i < drillCount; i++) {
        const cat = categories[i % categories.length];
        const catDrills = outdoor.filter((d) => d.category === cat);
        const drill = catDrills[Math.floor(Math.random() * catDrills.length)] || outdoor[0];
        drills.push({ id: `${dow}-${i}`, drill_id: drill.id, order: i, custom_duration_seconds: null, custom_reps: null, is_completed: false, completed_at: null });
      }
      days.push({ day_of_week: dow, type, drills, is_completed: false, completed_at: null });
    }

    return { child_profile_id: childProfileId, week_start_date: weekStart, days, created_at: new Date().toISOString() };
  }

  async function savePlan(updated: TrainingPlan) {
    setPlan(updated);
    await supabase.from('training_plans').update({ days: updated.days }).eq('id', updated.id);
  }

  function markDrillComplete(dayIndex: number, drillIndex: number) {
    if (!plan) return;
    const updated = { ...plan, days: [...plan.days] };
    updated.days[dayIndex] = { ...updated.days[dayIndex], drills: [...updated.days[dayIndex].drills] };
    updated.days[dayIndex].drills[drillIndex] = { ...updated.days[dayIndex].drills[drillIndex], is_completed: true, completed_at: new Date().toISOString() };
    if (updated.days[dayIndex].drills.every((d) => d.is_completed)) {
      updated.days[dayIndex].is_completed = true;
      updated.days[dayIndex].completed_at = new Date().toISOString();
    }
    savePlan(updated);
  }

  function swapDrill(dayIndex: number, drillIndex: number, newDrillId: string) {
    if (!plan) return;
    const updated = { ...plan, days: [...plan.days] };
    updated.days[dayIndex] = { ...updated.days[dayIndex], drills: [...updated.days[dayIndex].drills] };
    updated.days[dayIndex].drills[drillIndex] = { ...updated.days[dayIndex].drills[drillIndex], drill_id: newDrillId };
    savePlan(updated);
  }

  function switchToIndoor(dayIndex: number) {
    if (!plan) return;
    const updated = { ...plan, days: [...plan.days] };
    const day = updated.days[dayIndex];
    const newDrills: PlannedDrill[] = day.drills.map((d, i) => {
      const indoor = indoorDrills[i % indoorDrills.length];
      return { ...d, drill_id: indoor.id };
    });
    updated.days[dayIndex] = { ...day, type: 'indoor', drills: newDrills };
    savePlan(updated);
  }

  const todaySession = plan?.days.find((d) => d.day_of_week === new Date().getDay()) || null;

  return { plan, todaySession, loading, loadPlan, markDrillComplete, swapDrill, switchToIndoor, savePlan };
}
