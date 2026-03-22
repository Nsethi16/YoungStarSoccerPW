'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTraining } from '@/hooks/useTraining';
import { getDrillById, allDrills, drillCategories } from '@/lib/drills';
import { DAY_NAMES, formatDuration } from '@/lib/constants';
import Navigation from '@/components/Navigation';

export default function TrainPage() {
  const { childProfile } = useAuth();
  const { plan, loadPlan, swapDrill } = useTraining();
  const [swapTarget, setSwapTarget] = useState<{ day: number; drill: number } | null>(null);

  useEffect(() => {
    if (childProfile) loadPlan(childProfile.id, childProfile.team_practice_days);
  }, [childProfile, loadPlan]);

  return (
    <div className="pb-20 max-w-lg mx-auto">
      <div className="p-4"><h1 className="text-xl font-bold">📅 Training Plan</h1></div>

      {/* Week overview dots */}
      {plan && (
        <div className="flex justify-around px-4 mb-4">
          {plan.days.map((day) => (
            <div key={day.day_of_week} className="text-center">
              <div className="text-[10px] font-bold mb-1">{DAY_NAMES[day.day_of_week].slice(0, 3)}</div>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                ${day.is_completed ? 'bg-green-500 text-white' :
                  day.type === 'restDay' ? 'bg-blue-100 text-blue-500' :
                  day.type === 'teamPractice' ? 'bg-orange-100 text-orange-500' :
                  'bg-purple-100 text-purple-500'}
                ${day.day_of_week === new Date().getDay() ? 'ring-2 ring-green-400' : ''}`}>
                {day.is_completed ? '✓' : day.day_of_week === new Date().getDay() ? '•' : ''}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="px-4 space-y-3">
        {plan?.days.map((day, dayIdx) => (
          <div key={day.day_of_week} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold">{DAY_NAMES[day.day_of_week]}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold
                ${day.type === 'restDay' ? 'bg-blue-100 text-blue-600' :
                  day.type === 'teamPractice' ? 'bg-orange-100 text-orange-600' :
                  day.type === 'indoor' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-purple-100 text-purple-600'}`}>
                {day.type === 'restDay' ? 'Rest' : day.type === 'teamPractice' ? 'Practice Day' : day.type === 'indoor' ? 'Indoor' : 'Training Day'}
              </span>
            </div>

            {day.type === 'restDay' ? (
              <p className="text-sm text-gray-500">Rest and recover 😴</p>
            ) : (
              <div className="space-y-2">
                {day.drills.map((pd, drillIdx) => {
                  const drill = getDrillById(pd.drill_id);
                  if (!drill) return null;
                  return (
                    <div key={pd.id} className="flex items-center gap-2">
                      <span className={pd.is_completed ? 'text-green-500' : 'text-gray-300'}>{pd.is_completed ? '✅' : '⭕'}</span>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{drill.name}</p>
                        <p className="text-xs text-gray-400">{drill.category} • {formatDuration(drill.duration_seconds)}{drill.reps ? ` • ${drill.reps} reps` : ''}</p>
                      </div>
                      <button onClick={() => setSwapTarget({ day: dayIdx, drill: drillIdx })} className="text-blue-500 text-xs">🔄</button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Swap modal */}
      {swapTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={() => setSwapTarget(null)}>
          <div className="bg-white w-full max-h-[70vh] rounded-t-2xl overflow-y-auto p-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-bold text-lg mb-3">Swap Drill</h3>
            {drillCategories.map((cat) => (
              <div key={cat} className="mb-3">
                <p className="text-xs font-bold text-gray-500 mb-1">{cat}</p>
                {allDrills.filter((d) => d.category === cat).map((d) => (
                  <button key={d.id} onClick={() => { swapDrill(swapTarget.day, swapTarget.drill, d.id); setSwapTarget(null); }}
                    className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded-lg">
                    <p className="text-sm font-semibold">{d.name}</p>
                    <p className="text-xs text-gray-400">{formatDuration(d.duration_seconds)} • {d.difficulty}{d.is_indoor ? ' • 🏠' : ''}</p>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <Navigation />
    </div>
  );
}
