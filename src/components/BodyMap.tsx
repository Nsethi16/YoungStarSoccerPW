'use client';
import { SorenessArea } from '@/lib/types';

const bodyParts: { part: string; label: string; x: number; y: number }[] = [
  { part: 'Left Ankle', label: 'L Ankle', x: 35, y: 90 },
  { part: 'Right Ankle', label: 'R Ankle', x: 65, y: 90 },
  { part: 'Left Shin', label: 'L Shin', x: 35, y: 75 },
  { part: 'Right Shin', label: 'R Shin', x: 65, y: 75 },
  { part: 'Left Knee', label: 'L Knee', x: 35, y: 62 },
  { part: 'Right Knee', label: 'R Knee', x: 65, y: 62 },
  { part: 'Left Thigh', label: 'L Thigh', x: 35, y: 48 },
  { part: 'Right Thigh', label: 'R Thigh', x: 65, y: 48 },
  { part: 'Left Hip', label: 'L Hip', x: 32, y: 36 },
  { part: 'Right Hip', label: 'R Hip', x: 68, y: 36 },
  { part: 'Lower Back', label: 'Lower Back', x: 50, y: 30 },
  { part: 'Upper Back', label: 'Upper Back', x: 50, y: 18 },
];

const severityColors = ['', 'bg-yellow-400', 'bg-orange-400', 'bg-red-500'];

export default function BodyMap({ areas, onChange }: { areas: SorenessArea[]; onChange: (a: SorenessArea[]) => void }) {
  function toggle(part: string) {
    const idx = areas.findIndex((a) => a.body_part === part);
    if (idx === -1) {
      onChange([...areas, { body_part: part, severity: 1 }]);
    } else if (areas[idx].severity < 3) {
      const updated = [...areas];
      updated[idx] = { ...updated[idx], severity: updated[idx].severity + 1 };
      onChange(updated);
    } else {
      onChange(areas.filter((_, i) => i !== idx));
    }
  }

  return (
    <div>
      <div className="relative w-full max-w-[240px] mx-auto h-[240px]">
        <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-10">🧍</div>
        {bodyParts.map((bp) => {
          const area = areas.find((a) => a.body_part === bp.part);
          return (
            <button key={bp.part} onClick={() => toggle(bp.part)}
              className={`absolute w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${area ? `${severityColors[area.severity]} text-white border-transparent` : 'bg-gray-100 border-gray-300 text-gray-400'}`}
              style={{ left: `${bp.x}%`, top: `${bp.y}%`, transform: 'translate(-50%, -50%)' }}>
              {area ? area.severity : '·'}
            </button>
          );
        })}
      </div>
      <div className="flex justify-center gap-4 mt-2 text-xs">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-400" /> Mild</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-orange-400" /> Moderate</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500" /> Severe</span>
      </div>
      {areas.length > 0 && (
        <div className="mt-3 space-y-1">
          {areas.map((a) => (
            <div key={a.body_part} className="flex justify-between text-xs px-2">
              <span>{a.body_part}</span>
              <span className={a.severity === 1 ? 'text-yellow-600' : a.severity === 2 ? 'text-orange-600' : 'text-red-600'}>
                {a.severity === 1 ? 'Mild' : a.severity === 2 ? 'Moderate' : 'Severe'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
