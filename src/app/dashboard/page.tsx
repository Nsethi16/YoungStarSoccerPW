'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTraining } from '@/hooks/useTraining';
import { useProgress } from '@/hooks/useProgress';
import { useBadges } from '@/hooks/useBadges';
import { getDrillById } from '@/lib/drills';
import { getTodayChallenge, formatDuration } from '@/lib/constants';
import { fetchWeather } from '@/lib/weather';
import { WeatherData, DashboardMode } from '@/lib/types';
import Navigation from '@/components/Navigation';
import StatCard from '@/components/StatCard';
import StreakFlame from '@/components/StreakFlame';
import MotivationQuote from '@/components/MotivationQuote';
import WeatherBanner from '@/components/WeatherBanner';
import Link from 'next/link';

export default function DashboardPage() {
  const { childProfile } = useAuth();
  const { plan, todaySession, loadPlan, switchToIndoor } = useTraining();
  const { sessionLogs, personalRecords, loadProgress } = useProgress();
  const { earnedBadges, loadBadges, isEarned } = useBadges();
  const [mode, setMode] = useState<DashboardMode>('child');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const challenge = getTodayChallenge();

  useEffect(() => {
    if (!childProfile) return;
    loadPlan(childProfile.id, childProfile.team_practice_days);
    loadProgress(childProfile.id);
    loadBadges(childProfile.id);
    fetchWeather(40.7, -74.0).then(setWeather);
  }, [childProfile, loadPlan, loadProgress, loadBadges]);

  if (!childProfile) return null;

  const todayDayIdx = plan?.days.findIndex((d) => d.day_of_week === new Date().getDay()) ?? -1;
  const weekSessions = sessionLogs.filter((l) => new Date(l.date) >= new Date(new Date().setDate(new Date().getDate() - 7))).length;

  return (
    <div className="pb-20 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <h1 className="text-xl font-bold">{mode === 'child' ? '⚽ Let\'s Train!' : '📊 Parent Dashboard'}</h1>
        <button onClick={() => setMode(mode === 'child' ? 'parent' : 'child')}
          className="text-sm bg-green-100 text-green-700 px-3 py-1.5 rounded-lg font-semibold">
          {mode === 'child' ? '👨 Parent' : '👦 Child'}
        </button>
      </div>

      <div className="px-4 space-y-4">
        {mode === 'child' ? (
          <>
            {/* Avatar & greeting */}
            <div className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-3xl">⚽</div>
              <div>
                <h2 className="text-lg font-bold">Hey, {childProfile.name}! 👋</h2>
                <p className="text-sm text-gray-500">{childProfile.total_sessions_completed} sessions completed</p>
              </div>
            </div>

            {/* Streak + Challenge */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-orange-50 rounded-xl p-4 text-center">
                <StreakFlame streak={childProfile.current_streak} />
                <p className="text-xs font-bold mt-1">{childProfile.current_streak} day streak</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 text-center">
                <span className="text-3xl">⚡</span>
                <p className="text-xs font-bold mt-1">Daily Challenge</p>
                <p className="text-[10px] text-gray-600 mt-0.5 line-clamp-2">{challenge.description}</p>
              </div>
            </div>

            {/* Today's Training */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold">Today&apos;s Training</h3>
                {todaySession && <span className="text-xs text-gray-500">{todaySession.type === 'restDay' ? 'Rest Day 😴' : `${todaySession.drills.length} drills`}</span>}
              </div>
              {todaySession?.type === 'restDay' ? (
                <div className="flex items-center gap-3 bg-blue-50 rounded-lg p-3"><span className="text-2xl">😴</span><p className="text-sm">Rest day — recharge for tomorrow!</p></div>
              ) : todaySession ? (
                <>
                  {todaySession.drills.map((pd) => {
                    const drill = getDrillById(pd.drill_id);
                    if (!drill) return null;
                    return (
                      <div key={pd.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                        <span className={`text-lg ${pd.is_completed ? 'text-green-500' : 'text-gray-300'}`}>{pd.is_completed ? '✅' : '⭕'}</span>
                        <div className="flex-1"><p className="text-sm font-semibold">{drill.name}</p><p className="text-xs text-gray-400">{drill.category}</p></div>
                        <span className="text-xs text-gray-400">{formatDuration(drill.duration_seconds)}</span>
                      </div>
                    );
                  })}
                  <Link href="/guided" className="block mt-3 w-full py-3 bg-green-500 text-white font-bold rounded-xl text-center">▶ Start Training</Link>
                </>
              ) : null}
            </div>

            <MotivationQuote streak={childProfile.current_streak} />
          </>
        ) : (
          <>
            {/* Parent mode */}
            <WeatherBanner weather={weather} onSwitchIndoor={() => todayDayIdx >= 0 && switchToIndoor(todayDayIdx)} />

            <div className="grid grid-cols-2 gap-3">
              <StatCard title="This Week" value={`${weekSessions}`} subtitle="sessions" icon="🏃" color="green" />
              <StatCard title="Streak" value={`${childProfile.current_streak}`} subtitle="days" icon="🔥" color="orange" />
              <StatCard title="Total" value={`${childProfile.total_sessions_completed}`} subtitle="sessions" icon="🏆" color="blue" />
              <StatCard title="Records" value={`${Object.keys(personalRecords).length}`} subtitle="personal bests" icon="⭐" color="yellow" />
            </div>

            {/* Week overview */}
            {plan && (
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="font-bold mb-3">This Week</h3>
                {plan.days.map((day) => {
                  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                  const completed = day.drills.filter((d) => d.is_completed).length;
                  return (
                    <div key={day.day_of_week} className="flex items-center gap-2 py-1.5">
                      <span className="text-xs w-8 font-semibold">{dayNames[day.day_of_week]}</span>
                      {day.type === 'restDay' ? <span className="text-xs text-blue-500">Rest</span> : (
                        <>
                          <div className="flex-1 bg-gray-100 rounded-full h-2"><div className={`h-2 rounded-full ${day.is_completed ? 'bg-green-500' : 'bg-blue-400'}`} style={{ width: `${day.drills.length > 0 ? (completed / day.drills.length) * 100 : 0}%` }} /></div>
                          <span className="text-xs text-gray-400">{completed}/{day.drills.length}</span>
                          {day.is_completed && <span className="text-green-500">✅</span>}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Quick actions */}
            <div className="space-y-2">
              <Link href="/wellness" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm"><span>❤️</span><span className="flex-1 text-sm font-semibold">Daily Wellness Check-in</span><span className="text-gray-400">›</span></Link>
              <Link href="/train" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm"><span>📅</span><span className="flex-1 text-sm font-semibold">Edit Training Plan</span><span className="text-gray-400">›</span></Link>
              <Link href="/progress" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm"><span>📈</span><span className="flex-1 text-sm font-semibold">View Progress Charts</span><span className="text-gray-400">›</span></Link>
              <Link href="/wellness/trends" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm"><span>💚</span><span className="flex-1 text-sm font-semibold">Wellness Trends</span><span className="text-gray-400">›</span></Link>
              <Link href="/review" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm"><span>📋</span><span className="flex-1 text-sm font-semibold">Weekly Review & PDF</span><span className="text-gray-400">›</span></Link>
            </div>
          </>
        )}
      </div>
      <Navigation />
    </div>
  );
}
