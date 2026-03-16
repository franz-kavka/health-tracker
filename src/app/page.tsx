"use client";

import { useEffect, useState, useCallback } from "react";
import StreakBanner from "@/components/StreakBanner";
import WeightChart from "@/components/WeightChart";
import HeatmapCalendar from "@/components/HeatmapCalendar";
import TodayMenu from "@/components/TodayMenu";
import CheckinForm from "@/components/CheckinForm";
import PhaseIndicator from "@/components/PhaseIndicator";

interface StatusData {
  streak: number;
  phase: number;
  phaseName: string;
  dayType: string;
  todayMenu: Array<{
    name: string;
    sets: number;
    reps: number;
    weight_kg: number | null;
    notes?: string | null;
  }>;
  minimumMenu: Array<{
    name: string;
    sets: number;
    reps: number;
    weight_kg: number | null;
    notes?: string | null;
  }>;
  nudgeMessage: string;
  completionRate: number;
  phaseReadiness: { ready: boolean; message: string };
  daysSinceStart: number;
  latestWeight: number;
  targetWeight: number;
  weightTrend: { dates: string[]; weights: number[]; movingAvg: number[] };
  heatmap: Array<{ date: string; level: 0 | 1 | 2 | 3 }>;
  checkedInToday: boolean;
}

export default function Home() {
  const [status, setStatus] = useState<StatusData | null>(null);
  const [checkinResult, setCheckinResult] = useState<{
    streak: number;
    message: string;
  } | null>(null);

  const fetchStatus = useCallback(async () => {
    const res = await fetch("/api/status");
    const data = await res.json();
    setStatus(data);
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  function handleCheckin(result: { streak: number; message: string }) {
    setCheckinResult(result);
    fetchStatus();
  }

  if (!status) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <StreakBanner
          streak={status.streak}
          phase={status.phase}
          phaseName={status.phaseName}
          daysSinceStart={status.daysSinceStart}
          nudgeMessage={status.nudgeMessage}
          completionRate={status.completionRate}
        />
      </div>

      {checkinResult && (
        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-blue-800 font-medium">{checkinResult.message}</p>
          <p className="text-blue-600 text-sm mt-1">
            Streak: {checkinResult.streak}日連続
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
        <div className="lg:col-span-3 space-y-6">
          <WeightChart
            dates={status.weightTrend.dates}
            weights={status.weightTrend.weights}
            movingAvg={status.weightTrend.movingAvg}
            targetWeight={status.targetWeight}
          />
          <HeatmapCalendar data={status.heatmap} />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <TodayMenu
            menu={status.todayMenu}
            dayType={status.dayType}
            phase={status.phase}
          />
          <CheckinForm
            todayMenu={status.todayMenu}
            minimumMenu={status.minimumMenu}
            latestWeight={status.latestWeight}
            checkedInToday={status.checkedInToday}
            onCheckin={handleCheckin}
          />
        </div>
      </div>

      <PhaseIndicator
        currentPhase={status.phase}
        phaseReadiness={status.phaseReadiness}
      />
    </main>
  );
}
