"use client";

import type { HeatmapEntry } from "@/lib/analytics";

interface Props {
  data: HeatmapEntry[];
}

const LEVEL_COLORS = [
  "bg-gray-100", // 0: no data
  "bg-gray-300", // 1: skip
  "bg-green-200", // 2: minimum
  "bg-green-500", // 3: complete
];

const LEVEL_LABELS = ["未記録", "スキップ", "最低ライン", "完了"];

export default function HeatmapCalendar({ data }: Props) {
  // Group by weeks (7 days per column, Sunday start)
  const weeks: HeatmapEntry[][] = [];
  let currentWeek: HeatmapEntry[] = [];

  // Pad start to align with day of week
  if (data.length > 0) {
    const firstDay = new Date(data[0].date).getDay();
    for (let i = 0; i < firstDay; i++) {
      currentWeek.push({ date: "", level: 0 });
    }
  }

  for (const entry of data) {
    currentWeek.push(entry);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        実施カレンダー
      </h2>
      <div className="flex gap-1 overflow-x-auto pb-2">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((entry, di) => (
              <div
                key={`${wi}-${di}`}
                className={`w-3.5 h-3.5 rounded-sm ${
                  entry.date ? LEVEL_COLORS[entry.level] : "bg-transparent"
                }`}
                title={
                  entry.date
                    ? `${entry.date}: ${LEVEL_LABELS[entry.level]}`
                    : ""
                }
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
        <span>少</span>
        {LEVEL_COLORS.map((color, i) => (
          <div key={i} className="flex items-center gap-1">
            <div className={`w-3 h-3 rounded-sm ${color}`} />
            <span>{LEVEL_LABELS[i]}</span>
          </div>
        ))}
        <span>多</span>
      </div>
    </div>
  );
}
