import { NextRequest, NextResponse } from "next/server";
import { getRecentLogs } from "@/lib/logger";

export async function GET(req: NextRequest) {
  const days = Number(req.nextUrl.searchParams.get("days") ?? "30");
  const logs = await getRecentLogs(days);
  return NextResponse.json(logs);
}
