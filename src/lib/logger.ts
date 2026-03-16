import { readFile, appendFile, readdir, mkdir } from "fs/promises";
import path from "path";
import type { DailyLog } from "./models";

const LOG_DIR = path.join(process.cwd(), "data", "log");

function logPath(date: string): string {
  const ym = date.slice(0, 7).replace("-", "");
  return path.join(LOG_DIR, `${ym}_health.jsonl`);
}

export async function logDaily(entry: DailyLog): Promise<void> {
  await mkdir(LOG_DIR, { recursive: true });
  const line = JSON.stringify(entry) + "\n";
  await appendFile(logPath(entry.date), line, "utf-8");
}

export async function getRecentLogs(days: number): Promise<DailyLog[]> {
  const allLogs = await getAllLogs();
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  return allLogs.filter((l) => l.date >= cutoffStr);
}

export async function getAllLogs(): Promise<DailyLog[]> {
  await mkdir(LOG_DIR, { recursive: true });
  const files = await readdir(LOG_DIR);
  const jsonlFiles = files
    .filter((f) => f.endsWith("_health.jsonl"))
    .sort();

  const logs: DailyLog[] = [];
  for (const file of jsonlFiles) {
    const content = await readFile(path.join(LOG_DIR, file), "utf-8");
    for (const line of content.trim().split("\n")) {
      if (line.trim()) {
        logs.push(JSON.parse(line));
      }
    }
  }
  return logs.sort((a, b) => a.date.localeCompare(b.date));
}

function getLocalDateStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export async function getTodayLog(): Promise<DailyLog | null> {
  const today = getLocalDateStr();
  const logs = await getRecentLogs(1);
  return logs.find((l) => l.date === today) ?? null;
}

export { getLocalDateStr };
