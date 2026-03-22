'use client';
export default function StatCard({ title, value, subtitle, icon, color }: { title: string; value: string; subtitle: string; icon: string; color: string }) {
  const colors: Record<string, string> = {
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-500',
    blue: 'bg-blue-50 text-blue-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-500',
  };
  return (
    <div className={`rounded-xl p-4 text-center ${colors[color] || 'bg-gray-50'}`}>
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs font-semibold">{title}</div>
      <div className="text-[10px] opacity-70">{subtitle}</div>
    </div>
  );
}
