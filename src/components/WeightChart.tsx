"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface Props {
  dates: string[];
  weights: number[];
  movingAvg: number[];
  targetWeight: number;
}

export default function WeightChart({
  dates,
  weights,
  movingAvg,
  targetWeight,
}: Props) {
  const data = dates.map((date, i) => ({
    date: date.slice(5), // MM-DD
    weight: weights[i],
    avg: movingAvg[i],
  }));

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          体重トレンド
        </h2>
        <p className="text-gray-400 text-sm text-center py-8">
          体重を記録するとここにグラフが表示されます
        </p>
      </div>
    );
  }

  const allWeights = [...weights, ...movingAvg, targetWeight];
  const minW = Math.floor(Math.min(...allWeights) - 1);
  const maxW = Math.ceil(Math.max(...allWeights) + 1);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        体重トレンド
      </h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#9ca3af" />
          <YAxis
            domain={[minW, maxW]}
            tick={{ fontSize: 11 }}
            stroke="#9ca3af"
            unit="kg"
          />
          <Tooltip
            formatter={(value) => [`${value} kg`]}
            labelFormatter={(label) => `${label}`}
          />
          <Legend />
          <ReferenceLine
            y={targetWeight}
            stroke="#10b981"
            strokeDasharray="5 5"
            label={{ value: "目標", position: "right", fontSize: 11 }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#93c5fd"
            strokeWidth={1}
            dot={{ r: 3, fill: "#93c5fd" }}
            name="実測値"
          />
          <Line
            type="monotone"
            dataKey="avg"
            stroke="#3b82f6"
            strokeWidth={2.5}
            dot={false}
            name="7日平均"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
