'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useProgress } from '@/hooks/useProgress';
import { useWellness } from '@/hooks/useWellness';
import { supabase } from '@/lib/supabase';
import { WeeklyReview } from '@/lib/types';
import { getStartOfWeek } from '@/lib/constants';
import { generateWeeklyPDF } from '@/lib/pdf';
import Navigation from '@/components/Navigation';

export default function ReviewPage() {
  const { childProfile } = useAuth();
  const { records, sessionLogs, loadProgress } = useProgress();
  const { recentLogs, loadWellness } = useWellness();
  const [review, setReview] = useState<WeeklyReview | null>(null);
  const [pastReviews, setPastReviews] = useState<WeeklyReview[]>([]);
  const [reflection, setReflection] = useState('');
  const [goals, setGoals] = useState(['', '', '']);

  useEffect(() => {
    if (!childProfile) return;
    loadProgress(childProfile.id);
    loadWellness(childProfile.id);
    loadPastReviews(childProfile.id);
  }, [childProfile, loadProgress, loadWellness]);

  async function loadPastReviews(childProfileId: string) {
    const { data } = await supabase.from('weekly_reviews').select('*').eq('child_profile_id', childProfileId).order('week_start_date', { ascending: false }).limit(10);
    setPastReviews(data || []);
  }

  function generate() {
    if (!childProfile) return;
    const weekStart = getStartOfWeek();
    const weekLogs = sessionLogs.filter((l) => new Date(l.date) >= weekStart);
    const weekRecords = records.filter((r) => new Date(r.date) >= weekStart && r.is_personal_record);

    const rev: WeeklyReview = {
      child_profile_id: childProfile.id,
      week_start_date: weekStart.toISOString().split('T')[0],
      sessions_completed: weekLogs.length,
      total_sessions: 6,
      total_drills_completed: weekLogs.reduce((a, l) => a + l.drills_completed, 0),
      total_minutes_trained: weekLogs.reduce((a, l) => a + l.duration_minutes, 0),
      biggest_improvement: weekRecords.length > 0 ? `New personal record in ${weekRecords[0].drill_name}!` : null,
      personal_records_set: weekRecords.length,
      reflection_hard: null,
      goals_for_next_week: [],
      created_at: new Date().toISOString(),
    };
    setReview(rev);
  }

  async function save() {
    if (!review || !childProfile) return;
    const toSave = { ...review, reflection_hard: reflection, goals_for_next_week: goals.filter(Boolean) };
    const { data } = await supabase.from('weekly_reviews').insert(toSave).select().single();
    if (data) {
      setReview(data);
      setPastReviews((prev) => [data, ...prev]);
    }
  }

  function exportPDF() {
    if (!review || !childProfile) return;
    const doc = generateWeeklyPDF({ ...review, reflection_hard: reflection, goals_for_next_week: goals.filter(Boolean) }, childProfile.name, recentLogs);
    doc.save(`${childProfile.name}_weekly_report.pdf`);
  }

  return (
    <div className="pb-20 max-w-lg mx-auto">
      <div className="p-4"><h1 className="text-xl font-bold">📋 Weekly Review</h1></div>
      <div className="px-4 space-y-4">
        {!review ? (
          <div className="text-center py-8">
            <span className="text-5xl">📊</span>
            <h2 className="text-lg font-bold mt-4">Ready for your weekly review?</h2>
            <p className="text-sm text-gray-500 mt-2">Let&apos;s see how the week went and set goals.</p>
            <button onClick={generate} className="mt-6 px-6 py-3 bg-purple-500 text-white rounded-xl font-bold">✨ Generate Review</button>
          </div>
        ) : (
          <>
            {/* Summary */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h3 className="font-bold mb-3">📊 This Week&apos;s Summary</h3>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div><div className="text-xl font-bold">{review.sessions_completed}/{review.total_sessions}</div><div className="text-[10px] text-gray-500">Sessions</div></div>
                <div><div className="text-xl font-bold">{review.total_drills_completed}</div><div className="text-[10px] text-gray-500">Drills</div></div>
                <div><div className="text-xl font-bold">{review.total_minutes_trained}</div><div className="text-[10px] text-gray-500">Minutes</div></div>
                <div><div className="text-xl font-bold">{review.personal_records_set}</div><div className="text-[10px] text-gray-500">PRs</div></div>
              </div>
            </div>

            {review.biggest_improvement && (
              <div className="bg-yellow-50 rounded-xl p-3 flex items-center gap-2"><span>🏆</span><span className="text-sm font-bold">{review.biggest_improvement}</span></div>
            )}

            {/* Reflection */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h3 className="font-bold mb-2">💭 What felt hard this week?</h3>
              <textarea value={reflection} onChange={(e) => setReflection(e.target.value)} placeholder="Write your thoughts..."
                className="w-full p-3 bg-gray-50 rounded-lg text-sm outline-none resize-none" rows={3} />
            </div>

            {/* Goals */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h3 className="font-bold mb-2">🎯 Goals for Next Week</h3>
              <p className="text-xs text-gray-500 mb-3">Set 1–3 goals</p>
              {goals.map((g, i) => (
                <div key={i} className="flex items-center gap-2 mb-2">
                  <span className="text-green-500 font-bold text-sm">{i + 1}.</span>
                  <input type="text" value={g} onChange={(e) => { const n = [...goals]; n[i] = e.target.value; setGoals(n); }} placeholder={`Goal ${i + 1}`}
                    className="flex-1 px-3 py-2 bg-gray-50 rounded-lg text-sm outline-none" />
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button onClick={save} className="flex-1 py-3 bg-green-500 text-white rounded-xl font-bold">💾 Save</button>
              <button onClick={exportPDF} className="flex-1 py-3 bg-blue-500 text-white rounded-xl font-bold">📄 Export PDF</button>
            </div>
          </>
        )}

        {/* Past reviews */}
        {pastReviews.length > 0 && (
          <div>
            <h3 className="font-bold mb-2">📋 Past Reviews</h3>
            {pastReviews.map((r) => (
              <div key={r.id} className="bg-white rounded-xl p-3 shadow-sm mb-2">
                <p className="text-sm font-bold">Week of {new Date(r.week_start_date).toLocaleDateString()}</p>
                <p className="text-xs text-gray-500">{r.sessions_completed}/{r.total_sessions} sessions • {r.personal_records_set} PRs</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Navigation />
    </div>
  );
}
