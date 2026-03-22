'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTraining } from '@/hooks/useTraining';
import { useProgress } from '@/hooks/useProgress';
import { getDrillById } from '@/lib/drills';
import { Drill, DrillResult } from '@/lib/types';
import { TRAINING, formatDuration } from '@/lib/constants';
import { announceNextDrill, announceStart, announceRest, announceComplete, playBeep, playSuccess, stopSpeaking } from '@/lib/audio';
import CountdownTimer from '@/components/CountdownTimer';
import MotivationQuote from '@/components/MotivationQuote';
import { useRouter } from 'next/navigation';

export default function GuidedPage() {
  const { childProfile } = useAuth();
  const { plan, todaySession, loadPlan, markDrillComplete } = useTraining();
  const { logResult, saveSessionLog } = useProgress();
  const router = useRouter();

  const [drills, setDrills] = useState<Drill[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [results, setResults] = useState<DrillResult[]>([]);
  const [showMeasure, setShowMeasure] = useState(false);
  const [measureValue, setMeasureValue] = useState('');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (childProfile) loadPlan(childProfile.id, childProfile.team_practice_days);
  }, [childProfile, loadPlan]);

  useEffect(() => {
    if (!todaySession || todaySession.type === 'restDay') return;
    const sessionDrills = todaySession.drills.map((pd) => getDrillById(pd.drill_id)).filter(Boolean) as Drill[];
    setDrills(sessionDrills);
    setResults(sessionDrills.map((d) => ({ id: crypto.randomUUID(), drill_id: d.id, drill_name: d.name, completed: false, measured_value: null })));
  }, [todaySession]);

  const currentDrill = drills[currentIdx];

  const stopTimer = useCallback(() => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } }, []);

  function startSession() {
    if (!currentDrill) return;
    setIsRunning(true);
    setTimeLeft(currentDrill.duration_seconds);
    announceNextDrill(currentDrill.name);
    setTimeout(() => { announceStart(); startTimer(); }, 2000);
  }

  function startTimer() {
    stopTimer();
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopTimer();
          playBeep();
          return 0;
        }
        if (prev === 4) playBeep();
        return prev - 1;
      });
    }, 1000);
  }

  useEffect(() => {
    if (timeLeft === 0 && isRunning && !isPaused) {
      if (isResting) {
        setIsResting(false);
        setCurrentIdx((prev) => prev + 1);
      } else if (currentDrill) {
        completeDrill();
      }
    }
  }, [timeLeft]);

  useEffect(() => {
    if (currentIdx > 0 && currentIdx < drills.length && isRunning && !isResting) {
      const drill = drills[currentIdx];
      setTimeLeft(drill.duration_seconds);
      announceNextDrill(drill.name);
      setTimeout(() => { announceStart(); startTimer(); }, 2000);
    }
  }, [currentIdx]);

  function completeDrill(value?: number) {
    stopTimer();
    const updated = [...results];
    updated[currentIdx] = { ...updated[currentIdx], completed: true, measured_value: value ?? null };
    setResults(updated);
    playSuccess();

    if (value && currentDrill?.measurable_type && childProfile) {
      logResult(childProfile.id, currentDrill, value);
    }

    if (todaySession && plan) {
      const dayIdx = plan.days.findIndex((d) => d.day_of_week === todaySession.day_of_week);
      if (dayIdx >= 0) markDrillComplete(dayIdx, currentIdx);
    }

    if (currentIdx + 1 < drills.length) {
      setIsResting(true);
      setTimeLeft(TRAINING.REST_BETWEEN_DRILLS_SECONDS);
      announceRest(TRAINING.REST_BETWEEN_DRILLS_SECONDS);
      startTimer();
    } else {
      finishSession();
    }
  }

  function finishSession() {
    setIsComplete(true);
    setIsRunning(false);
    stopTimer();
    announceComplete();
    if (childProfile && plan) {
      saveSessionLog(childProfile.id, plan.id, new Date().getDay(), results, 20);
    }
  }

  function skipDrill() {
    stopTimer();
    if (currentIdx + 1 < drills.length) {
      setIsResting(true);
      setTimeLeft(TRAINING.REST_BETWEEN_DRILLS_SECONDS);
      startTimer();
    } else finishSession();
  }

  useEffect(() => () => { stopTimer(); stopSpeaking(); }, [stopTimer]);

  if (!todaySession || todaySession.type === 'restDay') {
    return (
      <div className="min-h-screen flex items-center justify-center text-center p-6">
        <div><span className="text-6xl">😴</span><h2 className="text-xl font-bold mt-4">Rest Day</h2><p className="text-gray-500 mt-2">Enjoy your day off!</p>
          <button onClick={() => router.push('/dashboard')} className="mt-6 px-6 py-3 bg-green-500 text-white rounded-xl font-bold">Back to Dashboard</button></div>
      </div>
    );
  }

  // Session complete screen
  if (isComplete) {
    const completed = results.filter((r) => r.completed).length;
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <span className="text-7xl mb-4">⭐</span>
        <h1 className="text-3xl font-bold mb-2">Amazing Work! 🎉</h1>
        <p className="text-gray-500 mb-6">{completed} of {drills.length} drills completed</p>
        <MotivationQuote streak={childProfile?.current_streak ?? 0} />
        <button onClick={() => router.push('/dashboard')} className="mt-8 px-8 py-3 bg-green-500 text-white rounded-xl font-bold">Finish</button>
      </div>
    );
  }

  // Ready screen
  if (!isRunning) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <span className="text-7xl mb-4">🏃</span>
        <h1 className="text-3xl font-bold mb-2">Ready to Train?</h1>
        <p className="text-gray-500 mb-6">{drills.length} drills today</p>
        <div className="w-full max-w-xs space-y-2 mb-8">
          {drills.map((d) => <div key={d.id} className="flex items-center gap-2 text-sm"><span>⚽</span>{d.name}</div>)}
        </div>
        <button onClick={startSession} className="px-8 py-4 bg-green-500 text-white text-xl font-bold rounded-2xl">▶ Start Session</button>
      </div>
    );
  }

  // Active session
  return (
    <div className="min-h-screen flex flex-col p-4">
      {/* Progress */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-2"><div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${(currentIdx / drills.length) * 100}%` }} /></div>
      <p className="text-center text-xs text-gray-500 mb-4">Drill {currentIdx + 1} of {drills.length}</p>

      <div className="flex-1 flex flex-col items-center justify-center">
        {isResting ? (
          <>
            <span className="text-5xl mb-4">☕</span>
            <h2 className="text-2xl font-bold mb-4">Rest</h2>
            <CountdownTimer seconds={timeLeft} isActive={true} />
            <p className="text-sm text-gray-500 mt-4">Get ready for the next drill!</p>
          </>
        ) : currentDrill ? (
          <>
            <h2 className="text-2xl font-bold text-center">{currentDrill.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{currentDrill.category}</p>
            <CountdownTimer seconds={timeLeft} isActive={!isPaused} />
            {currentDrill.instructions[0] && <p className="text-sm text-center text-gray-600 mt-4 max-w-xs">{currentDrill.instructions[0]}</p>}
            {currentDrill.reps && <p className="text-lg font-bold text-green-600 mt-2">{currentDrill.reps} reps</p>}
            {currentDrill.time_target && <p className="text-xs text-blue-500 mt-1">Target: {currentDrill.time_target}</p>}
          </>
        ) : null}
      </div>

      {/* Controls */}
      <div className="flex gap-3 justify-center pb-6">
        <button onClick={skipDrill} className="px-4 py-3 bg-orange-100 text-orange-600 rounded-xl font-bold">⏭ Skip</button>
        {isPaused ? (
          <button onClick={() => { setIsPaused(false); startTimer(); }} className="px-4 py-3 bg-green-500 text-white rounded-xl font-bold">▶ Resume</button>
        ) : (
          <button onClick={() => { setIsPaused(true); stopTimer(); }} className="px-4 py-3 bg-blue-500 text-white rounded-xl font-bold">⏸ Pause</button>
        )}
        <button onClick={() => {
          if (currentDrill?.measurable_type) { setShowMeasure(true); }
          else completeDrill();
        }} className="px-4 py-3 bg-green-500 text-white rounded-xl font-bold">✓ Done</button>
      </div>

      {/* Measure modal */}
      {showMeasure && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowMeasure(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-xs" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-bold text-lg mb-2">Log Your Result</h3>
            <p className="text-sm text-gray-500 mb-4">Enter your {currentDrill?.measurable_type}</p>
            <input type="number" step="0.1" value={measureValue} onChange={(e) => setMeasureValue(e.target.value)} placeholder="Enter value"
              className="w-full px-4 py-3 rounded-xl bg-gray-100 outline-none mb-4" autoFocus />
            <div className="flex gap-2">
              <button onClick={() => { setShowMeasure(false); completeDrill(); }} className="flex-1 py-2 rounded-xl bg-gray-200 font-semibold">Skip</button>
              <button onClick={() => { setShowMeasure(false); completeDrill(parseFloat(measureValue) || undefined); setMeasureValue(''); }}
                className="flex-1 py-2 rounded-xl bg-green-500 text-white font-semibold">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
