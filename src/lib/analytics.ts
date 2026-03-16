import type { DailyLog } from "./models";

function localDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function localMidnight(d: Date = new Date()): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function getStreak(logs: DailyLog[]): number {
  if (logs.length === 0) return 0;

  const sorted = [...logs]
    .filter((l) => l.completed)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (sorted.length === 0) return 0;

  const today = localDateStr(new Date());
  const yd = localMidnight();
  yd.setDate(yd.getDate() - 1);
  const yesterday = localDateStr(yd);

  if (sorted[0].date !== today && sorted[0].date !== yesterday) return 0;

  let streak = 1;
  for (let i = 0; i < sorted.length - 1; i++) {
    const current = parseLocalDate(sorted[i].date);
    const prev = parseLocalDate(sorted[i + 1].date);
    const diffDays =
      (current.getTime() - prev.getTime()) / 86400000;
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function getWeightTrend(
  logs: DailyLog[],
  days: number
): { dates: string[]; weights: number[]; movingAvg: number[] } {
  const withWeight = logs
    .filter((l) => l.weight_kg != null)
    .sort((a, b) => a.date.localeCompare(b.date));

  const cutoff = localMidnight();
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffStr = localDateStr(cutoff);
  const filtered = withWeight.filter((l) => l.date >= cutoffStr);

  const dates = filtered.map((l) => l.date);
  const weights = filtered.map((l) => l.weight_kg!);
  const movingAvg = calcMovingAverage(weights, 7);

  return { dates, weights, movingAvg };
}

function calcMovingAverage(values: number[], window: number): number[] {
  return values.map((_, i) => {
    const start = Math.max(0, i - window + 1);
    const slice = values.slice(start, i + 1);
    const avg = slice.reduce((s, v) => s + v, 0) / slice.length;
    return Math.round(avg * 10) / 10;
  });
}

export function getCompletionRate(logs: DailyLog[], days: number): number {
  const cutoff = localMidnight();
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffStr = localDateStr(cutoff);
  const recent = logs.filter((l) => l.date >= cutoffStr);
  if (recent.length === 0) return 0;
  const completed = recent.filter((l) => l.completed).length;
  return Math.round((completed / days) * 100);
}

export function getPhaseReadiness(
  logs: DailyLog[],
  currentPhase: number
): { ready: boolean; message: string } {
  const rate = getCompletionRate(logs, 14);
  if (rate >= 80 && currentPhase < 4) {
    return {
      ready: true,
      message: `過去2週間の実施率${rate}%。Phase ${currentPhase + 1}に進む準備ができています。`,
    };
  }
  return {
    ready: false,
    message:
      currentPhase >= 4
        ? "Phase 4（定着）に到達。重量を漸進的に上げていきましょう。"
        : `過去2週間の実施率${rate}%。80%以上でPhase ${currentPhase + 1}への進行を提案します。`,
  };
}

export function getDaysSinceStart(startDate: string): number {
  const start = parseLocalDate(startDate);
  const now = localMidnight();
  return Math.floor((now.getTime() - start.getTime()) / 86400000);
}

export interface HeatmapEntry {
  date: string;
  level: 0 | 1 | 2 | 3; // 0=no data, 1=skip, 2=minimum, 3=complete
}

export function getHeatmapData(
  logs: DailyLog[],
  days: number
): HeatmapEntry[] {
  const logMap = new Map(logs.map((l) => [l.date, l]));
  const entries: HeatmapEntry[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = localMidnight();
    d.setDate(d.getDate() - i);
    const dateStr = localDateStr(d);
    const log = logMap.get(dateStr);

    let level: 0 | 1 | 2 | 3 = 0;
    if (log) {
      if (!log.completed) level = 1;
      else if (log.minimum_only) level = 2;
      else level = 3;
    }
    entries.push({ date: dateStr, level });
  }
  return entries;
}
