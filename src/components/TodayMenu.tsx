"use client";

import type { Exercise } from "@/lib/models";

interface Props {
  menu: Exercise[];
  dayType: string;
  phase: number;
}

function formatExercise(ex: Exercise): string {
  const weight = ex.weight_kg ? ` ${ex.weight_kg}kg` : "";
  const notes = ex.notes ? ` (${ex.notes})` : "";
  return `${ex.name}${weight} ${ex.sets}x${ex.reps}${notes}`;
}

export default function TodayMenu({ menu, dayType, phase }: Props) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">今日のメニュー</h2>
        {phase >= 3 && (
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
            Day {dayType}
          </span>
        )}
      </div>
      <ul className="space-y-3">
        {menu.map((ex, i) => (
          <li
            key={i}
            className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl"
          >
            <span className="text-lg mt-0.5">
              {i === 0 ? "\u{1F4AA}" : "\u{1F3CB}"}
            </span>
            <div>
              <div className="font-medium text-gray-800">{ex.name}</div>
              <div className="text-sm text-gray-500">
                {ex.sets} x {ex.reps}
                {ex.weight_kg && ` @ ${ex.weight_kg}kg`}
                {ex.notes && (
                  <span className="text-gray-400 ml-1">({ex.notes})</span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
