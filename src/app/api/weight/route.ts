import { NextRequest, NextResponse } from "next/server";
import { getAllLogs } from "@/lib/logger";
import { getWeightTrend } from "@/lib/analytics";

export async function GET(req: NextRequest) {
  const days = Number(req.nextUrl.searchParams.get("days") ?? "90");
  const logs = await getAllLogs();
  const trend = getWeightTrend(logs, days);
  return NextResponse.json(trend);
}
