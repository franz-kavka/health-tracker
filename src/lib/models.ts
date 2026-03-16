export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  weight_kg: number | null;
  notes?: string | null;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  phase: number;
  exercises: Exercise[];
  weight_kg?: number;
  memo?: string;
  completed: boolean;
  minimum_only: boolean;
}

export interface UserConfig {
  height_cm: number;
  start_weight_kg: number;
  target_weight_kg: number;
  start_date: string;
}

export interface AppConfig {
  user: UserConfig;
  current_phase: number;
}

export interface PhaseMenu {
  name: string;
  duration_weeks: number | null;
  description: string;
  menus: Record<string, Exercise[]>;
  minimum: Exercise[];
}

export interface HabitsConfig {
  phases: Record<string, PhaseMenu>;
}

export type CheckinType = "complete" | "minimum" | "skip";
