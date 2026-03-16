import { NextRequest, NextResponse } from "next/server";
import { appendFile, readFile, mkdir } from "fs/promises";
import path from "path";
import { getLocalDateStr } from "@/lib/logger";
import { getAllLogs } from "@/lib/logger";
import { getStreak } from "@/lib/analytics";
import { getSurvivedMessage, getGaveInMessage } from "@/lib/craving";

const LOG_DIR = path.join(process.cwd(), "data", "log");

interface CravingEntry {
  timestamp: string;
  date: string;
  result: "survived" | "gave_in";
  duration_seconds: number;
}

async function getCravingLogs(): Promise<CravingEntry[]> {
  await mkdir(LOG_DIR, { recursive: true });
  const filePath = path.join(LOG_DIR, "cravings.jsonl");
  try {
    const content = await readFile(filePath, "utf-8");
    return content
      .trim()
      .split("\n")
      .filter((l) => l.trim())
      .map((l) => JSON.parse(l));
  } catch {
    return [];
  }
}

export async function GET() {
  const logs = await getCravingLogs();
  const allHealthLogs = await getAllLogs();
  const streak = getStreak(allHealthLogs);
  const total = logs.length;
  const survived = logs.filter((l) => l.result === "survived").length;
  const todayStr = getLocalDateStr();
  const todayCount = logs.filter((l) => l.date === todayStr).length;
  const todaySurvived = logs.filter(
    (l) => l.date === todayStr && l.result === "survived"
  ).length;

  return NextResponse.json({
    streak,
    total,
    survived,
    rate: total > 0 ? Math.round((survived / total) * 100) : null,
    todayCount,
    todaySurvived,
  });
}

export async function POST(req: NextRequest) {
  const body: { result: "survived" | "gave_in"; duration_seconds: number } =
    await req.json();

  const entry: CravingEntry = {
    timestamp: new Date().toISOString(),
    date: getLocalDateStr(),
    result: body.result,
    duration_seconds: body.duration_seconds,
  };

  await mkdir(LOG_DIR, { recursive: true });
  const filePath = path.join(LOG_DIR, "cravings.jsonl");
  await appendFile(filePath, JSON.stringify(entry) + "\n", "utf-8");

  const logs = await getCravingLogs();
  const total = logs.length;
  const survived = logs.filter((l) => l.result === "survived").length;

  const message =
    body.result === "survived"
      ? getSurvivedMessage(total, survived)
      : getGaveInMessage();

  return NextResponse.json({ success: true, message, total, survived });
}
