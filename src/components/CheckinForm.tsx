"use client";

import { useState } from "react";
import type { Exercise, CheckinType } from "@/lib/models";

interface Props {
  todayMenu: Exercise[];
  minimumMenu: Exercise[];
  latestWeight: number;
  checkedInToday: boolean;
  onCheckin: (result: { streak: number; message: string }) => void;
}

export default function CheckinForm({
  todayMenu,
  minimumMenu,
  latestWeight,
  checkedInToday,
  onCheckin,
}: Props) {
  const [weight, setWeight] = useState<string>(latestWeight?.toString() ?? "");
  const [memo, setMemo] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCheckin(type: CheckinType) {
    setLoading(true);
    try {
      const exercises =
        type === "minimum"
          ? minimumMenu
          : type === "complete"
            ? todayMenu
            : [];
      const res = await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkinType: type,
          exercises,
          weight_kg: weight ? parseFloat(weight) : undefined,
          memo: memo || undefined,
        }),
      });
      const data = await res.json();
      onCheckin(data);
    } finally {
      setLoading(false);
    }
  }

  if (checkedInToday) {
    return (
      <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
        <div className="text-center">
          <span className="text-3xl">&#x2705;</span>
          <p className="text-green-700 font-medium mt-2">
            今日のチェックイン完了
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">チェックイン</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            体重 (kg)
          </label>
          <input
            type="number"
            step="0.1"
            min="50"
            max="150"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="88.5"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            メモ
          </label>
          <input
            type="text"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="調子よかった、少しキツかった、等"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 pt-2">
          <button
            onClick={() => handleCheckin("complete")}
            disabled={loading}
            className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
          >
            &#x2705; メニュー完了
          </button>
          <button
            onClick={() => handleCheckin("minimum")}
            disabled={loading}
            className="w-full py-2.5 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 rounded-xl font-medium transition-colors disabled:opacity-50 text-sm"
          >
            &#x1F504; 最低ライン（ダンベル5回だけ）
          </button>
          <button
            onClick={() => handleCheckin("skip")}
            disabled={loading}
            className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-xl transition-colors disabled:opacity-50 text-sm"
          >
            &#x23ED; スキップ
          </button>
        </div>
      </div>
    </div>
  );
}
