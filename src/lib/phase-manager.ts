import type { DailyLog, Exercise, HabitsConfig } from "./models";

export function getTodayMenu(
  phase: number,
  habits: HabitsConfig,
  dayType?: string
): Exercise[] {
  const phaseConfig = habits.phases[String(phase)];
  if (!phaseConfig) return [];

  const menuKeys = Object.keys(phaseConfig.menus);

  if (menuKeys.length === 1) {
    return phaseConfig.menus[menuKeys[0]];
  }

  // Phase 3/4: A/B split
  const key = dayType ?? "A";
  return phaseConfig.menus[key] ?? phaseConfig.menus[menuKeys[0]];
}

export function getMinimumLine(
  phase: number,
  habits: HabitsConfig
): Exercise[] {
  const phaseConfig = habits.phases[String(phase)];
  return phaseConfig?.minimum ?? [];
}

export function getDayType(logs: DailyLog[], phase: number): string {
  if (phase < 3) return "default";

  // Alternate A/B based on last completed workout
  const completedLogs = logs
    .filter((l) => l.completed && !l.minimum_only)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (completedLogs.length === 0) return "A";

  const lastExercises = completedLogs[0].exercises;
  const hadPress = lastExercises.some((e) => e.name.includes("プレス"));
  return hadPress ? "B" : "A";
}

export function getPhaseName(phase: number, habits: HabitsConfig): string {
  return habits.phases[String(phase)]?.name ?? `Phase ${phase}`;
}

export function getPhaseDescription(
  phase: number,
  habits: HabitsConfig
): string {
  return habits.phases[String(phase)]?.description ?? "";
}
