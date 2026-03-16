"use client";

interface Props {
  streak: number;
  phase: number;
  phaseName: string;
  daysSinceStart: number;
  nudgeMessage: string;
  completionRate: number;
}

export default function StreakBanner({
  streak,
  phase,
  phaseName,
  daysSinceStart,
  nudgeMessage,
  completionRate,
}: Props) {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-4xl font-bold tracking-tight">
            {streak}
          </span>
          <span className="text-lg opacity-90">日連続</span>
        </div>
        <div className="text-right text-sm opacity-80">
          <div>
            Phase {phase} - {phaseName}
          </div>
          <div>Day {daysSinceStart}</div>
        </div>
      </div>
      <p className="text-white/90 text-sm italic">&ldquo;{nudgeMessage}&rdquo;</p>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 bg-white/20 rounded-full h-2">
          <div
            className="bg-white rounded-full h-2 transition-all duration-500"
            style={{ width: `${Math.min(completionRate, 100)}%` }}
          />
        </div>
        <span className="text-xs opacity-80">{completionRate}% / 30日</span>
      </div>
    </div>
  );
}
