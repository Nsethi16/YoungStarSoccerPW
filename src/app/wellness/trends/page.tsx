'use client';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useWellness } from '@/hooks/useWellness';
import Navigation from '@/components/Navigation';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { WELLNESS } from '@/lib/constants';

export default function WellnessTrendsPage() {
  const { childProfile } = useAuth();
  const { recentLogs, alerts, loadWellness } = useWellness();

  useEffect(() => {
    if (childProfile) loadWellness(childProfile.id);
  }, [childProfile, loadWellness]);

  const sleepData = [...recentLogs].reverse().map((l) => ({ date: new Date(l.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }), hours: l.sleep_hours }));
  const energyData = [...recentLogs].reverse().map((l) => ({ date: new Date(l.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }), level: l.energy_level }));
  const waterData = [...recentLogs].reverse().map((l) => ({ date: new Date(l.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }), glasses: l.water_glasses }));

  return (
    <div className="pb-20 max-w-lg mx-auto">
      <div className="p-4"><h1 className="text-xl font-bold">💚 Wellness Trends</h1></div>
      <div className="px-4 space-y-4">
        {/* Alerts */}
        {alerts.length > 0 && (
          <div>
            <h3 className="font-bold text-orange-600 mb-2">⚠️ Alerts</h3>
            {alerts.map((a, i) => (
              <div key={i} className="bg-orange-50 rounded-xl p-3 mb-2">
                <p className="text-sm font-bold">{a.message}</p>
                <p className="text-xs text-gray-600 mt-1">{a.recommendation}</p>
              </div>
            ))}
          </div>
        )}

        {recentLogs.length >= 2 ? (
          <>
            <ChartSection title="😴 Sleep" color="#3B82F6">
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={sleepData}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="date" tick={{ fontSize: 9 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip />
                  <ReferenceLine y={WELLNESS.MIN_HEALTHY_SLEEP_HOURS} stroke="red" strokeDasharray="3 3" /><Bar dataKey="hours" fill="#3B82F6" radius={[4, 4, 0, 0]} /></BarChart>
              </ResponsiveContainer>
            </ChartSection>

            <ChartSection title="⚡ Energy" color="#22C55E">
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={energyData}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="date" tick={{ fontSize: 9 }} /><YAxis tick={{ fontSize: 10 }} domain={[0, 5]} /><Tooltip />
                  <Bar dataKey="level" fill="#22C55E" radius={[4, 4, 0, 0]} /></BarChart>
              </ResponsiveContainer>
            </ChartSection>

            <ChartSection title="💧 Water" color="#06B6D4">
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={waterData}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="date" tick={{ fontSize: 9 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip />
                  <ReferenceLine y={WELLNESS.MIN_HEALTHY_WATER_GLASSES} stroke="red" strokeDasharray="3 3" /><Bar dataKey="glasses" fill="#06B6D4" radius={[4, 4, 0, 0]} /></BarChart>
              </ResponsiveContainer>
            </ChartSection>
          </>
        ) : (
          <div className="text-center py-12 text-gray-400"><span className="text-4xl">📊</span><p className="mt-2 text-sm">Log wellness for 2+ days to see trends</p></div>
        )}
      </div>
      <Navigation />
    </div>
  );
}

function ChartSection({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h3 className="font-bold mb-2">{title}</h3>
      {children}
    </div>
  );
}
