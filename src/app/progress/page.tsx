'use client';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useProgress } from '@/hooks/useProgress';
import Navigation from '@/components/Navigation';
import StatCard from '@/components/StatCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ProgressPage() {
  const { childProfile } = useAuth();
  const { records, personalRecords, loading, loadProgress, weekOverWeekData } = useProgress();

  useEffect(() => {
    if (childProfile) loadProgress(childProfile.id);
  }, [childProfile, loadProgress]);

  function formatValue(value: number, type: string) {
    if (type === 'Sprint Time') return `${value.toFixed(1)}s`;
    if (type === 'Shot Accuracy' || type === 'Passing Accuracy') return `${Math.round(value)}/10`;
    return `${Math.round(value)} reps`;
  }

  return (
    <div className="pb-20 max-w-lg mx-auto">
      <div className="p-4"><h1 className="text-xl font-bold">📈 Progress</h1></div>
      <div className="px-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <StatCard title="Total Sessions" value={`${records.length > 0 ? new Set(records.map((r) => r.date.split('T')[0])).size : 0}`} subtitle="completed" icon="🏃" color="green" />
          <StatCard title="Personal Records" value={`${Object.keys(personalRecords).length}`} subtitle="set" icon="⭐" color="yellow" />
        </div>

        {/* Personal Records */}
        {Object.keys(personalRecords).length > 0 && (
          <div>
            <h3 className="font-bold mb-3">🏆 Personal Records</h3>
            <div className="space-y-2">
              {Object.values(personalRecords).map((rec) => (
                <div key={rec.drill_id} className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-3">
                  <div className="flex-1"><p className="text-sm font-bold">{rec.drill_name}</p><p className="text-xs text-gray-400">{rec.measurable_type}</p></div>
                  <span className="text-lg font-bold text-green-600">{formatValue(rec.value, rec.measurable_type)}</span>
                  <span className="text-xs text-gray-400">{new Date(rec.date).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Charts */}
        <div>
          <h3 className="font-bold mb-3">📊 Week-over-Week Trends</h3>
          {Object.entries(personalRecords).map(([drillId, rec]) => {
            const data = weekOverWeekData(drillId);
            if (data.length < 2) return null;
            return (
              <div key={drillId} className="bg-white rounded-xl p-4 shadow-sm mb-3">
                <p className="text-sm font-bold mb-2">{rec.drill_name}</p>
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="week" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#33C759" strokeWidth={2} dot={{ fill: '#33C759' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            );
          })}

          {Object.keys(personalRecords).length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <span className="text-4xl">📊</span>
              <p className="mt-2 text-sm">Complete measurable drills to see progress charts!</p>
            </div>
          )}
        </div>
      </div>
      <Navigation />
    </div>
  );
}
