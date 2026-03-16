"use client";

interface Props {
  currentPhase: number;
  phaseReadiness: { ready: boolean; message: string };
}

const PHASES = [
  { num: 1, name: "種まき", icon: "\u{1F331}" },
  { num: 2, name: "発芽", icon: "\u{1F33F}" },
  { num: 3, name: "成長", icon: "\u{1F333}" },
  { num: 4, name: "定着", icon: "\u{1F3C6}" },
];

export default function PhaseIndicator({
  currentPhase,
  phaseReadiness,
}: Props) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Phase進行</h2>
      <div className="flex items-center justify-between mb-4">
        {PHASES.map((p, i) => (
          <div key={p.num} className="flex items-center">
            <div
              className={`flex flex-col items-center ${
                p.num === currentPhase
                  ? "scale-110"
                  : p.num < currentPhase
                    ? "opacity-60"
                    : "opacity-30"
              }`}
            >
              <span className="text-2xl">{p.icon}</span>
              <span
                className={`text-xs mt-1 ${
                  p.num === currentPhase
                    ? "font-bold text-blue-600"
                    : "text-gray-500"
                }`}
              >
                {p.name}
              </span>
            </div>
            {i < PHASES.length - 1 && (
              <div
                className={`w-8 h-0.5 mx-1 ${
                  p.num < currentPhase ? "bg-blue-400" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <p className="text-sm text-gray-500">{phaseReadiness.message}</p>
    </div>
  );
}
