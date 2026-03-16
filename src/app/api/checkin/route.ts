import { NextRequest, NextResponse } from "next/server";
import { getAppConfig } from "@/lib/config";
import { logDaily, getLocalDateStr } from "@/lib/logger";
import { getAllLogs } from "@/lib/logger";
import { getStreak } from "@/lib/analytics";
import { getCheckinMessage } from "@/lib/nudge";
import type { CheckinType, Exercise } from "@/lib/models";

interface CheckinBody {
  checkinType: CheckinType;
  exercises: Exercise[];
  weight_kg?: number;
  memo?: string;
}

export async function POST(req: NextRequest) {
  const body: CheckinBody = await req.json();
  const config = await getAppConfig();
  const today = getLocalDateStr();

  const isSkip = body.checkinType === "skip";
  const isMinimum = body.checkinType === "minimum";

  await logDaily({
    date: today,
    phase: config.current_phase,
    exercises: body.exercises,
    weight_kg: body.weight_kg,
    memo: body.memo,
    completed: !isSkip,
    minimum_only: isMinimum,
  });

  const allLogs = await getAllLogs();
  const streak = getStreak(allLogs);
  const message = isSkip
    ? "スキップ記録。明日また戻ってこよう。"
    : getCheckinMessage(streak, isMinimum);

  return NextResponse.json({ success: true, streak, message });
}
