import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { AppConfig, HabitsConfig } from "./models";

const DATA_DIR = path.join(process.cwd(), "data");

export async function getAppConfig(): Promise<AppConfig> {
  const raw = await readFile(path.join(DATA_DIR, "config.json"), "utf-8");
  return JSON.parse(raw);
}

export async function updateAppConfig(
  updates: Partial<AppConfig>
): Promise<AppConfig> {
  const current = await getAppConfig();
  const merged = { ...current, ...updates };
  await writeFile(
    path.join(DATA_DIR, "config.json"),
    JSON.stringify(merged, null, 2) + "\n",
    "utf-8"
  );
  return merged;
}

export async function getHabitsConfig(): Promise<HabitsConfig> {
  const raw = await readFile(path.join(DATA_DIR, "habits.json"), "utf-8");
  return JSON.parse(raw);
}
