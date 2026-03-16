import { NextResponse } from "next/server";
import { getAppConfig, getHabitsConfig } from "@/lib/config";
import { getRecentLogs, getAllLogs, getLocalDateStr } from "@/lib/logger";
import {
  getStreak,
  getWeightTrend,
  getCompletionRate,
  getPhaseReadiness,
  getDaysSinceStart,
  getHeatmapData,
} from "@/lib/analytics";
import { getTodayMenu, getDayType, getPhaseName, getMinimumLine } from "@/lib/phase-manager";
import { getNudgeMessage } from "@/lib/nudge";

export async function GET() {
  const [config, habits, allLogs] = await Promise.all([
    getAppConfig(),
    getHabitsConfig(),
    getAllLogs(),
  ]);

  const streak = getStreak(allLogs);
  const phase = config.current_phase;
  const phaseName = getPhaseName(phase, habits);
  const dayType = getDayType(allLogs, phase);
  const todayMenu = getTodayMenu(phase, habits, dayType);
  const minimumMenu = getMinimumLine(phase, habits);
  const nudgeMessage = getNudgeMessage(streak);
  const completionRate = getCompletionRate(allLogs, 30);
  const phaseReadiness = getPhaseReadiness(allLogs, phase);
  const daysSinceStart = getDaysSinceStart(config.user.start_date);
  const heatmap = getHeatmapData(allLogs, 90);

  const weightTrend = getWeightTrend(allLogs, 90);
  const latestWeight =
    weightTrend.weights.length > 0
      ? weightTrend.weights[weightTrend.weights.length - 1]
      : config.user.start_weight_kg;
  const latestMovingAvg =
    weightTrend.movingAvg.length > 0
      ? weightTrend.movingAvg[weightTrend.movingAvg.length - 1]
      : null;

  // Check if already checked in today
  const today = getLocalDateStr();
  const todayLog = allLogs.find((l) => l.date === today);

  return NextResponse.json({
    streak,
    phase,
    phaseName,
    dayType,
    todayMenu,
    minimumMenu,
    nudgeMessage,
    completionRate,
    phaseReadiness,
    daysSinceStart,
    latestWeight,
    latestMovingAvg,
    targetWeight: config.user.target_weight_kg,
    weightTrend,
    heatmap,
    checkedInToday: !!todayLog,
    todayLog,
  });
}
