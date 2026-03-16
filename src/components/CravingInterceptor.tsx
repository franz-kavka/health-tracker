"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { getInterceptMessage, getAlternative } from "@/lib/craving";

interface CravingStats {
  total: number;
  survived: number;
  rate: number | null;
  todayCount: number;
  todaySurvived: number;
}

interface Props {
  streak: number;
  onClose: () => void;
}

type Phase = "countdown" | "result";

const TIMER_SECONDS = 5 * 60; // 5 minutes

export default function CravingInterceptor({ streak, onClose }: Props) {
  const [phase, setPhase] = useState<Phase>("countdown");
  const [remaining, setRemaining] = useState(TIMER_SECONDS);
  const [message, setMessage] = useState("");
  const [alternative, setAlternative] = useState("");
  const [resultMessage, setResultMessage] = useState("");
  const [stats, setStats] = useState<CravingStats | null>(null);
  const startTime = useRef(Date.now());
  const messageInterval = useRef<ReturnType<typeof setInterval>>(undefined);

  const rotateMessage = useCallback(() => {
    setMessage(getInterceptMessage(streak, remaining));
    setAlternative(getAlternative());
  }, [streak, remaining]);

  useEffect(() => {
    rotateMessage();
    messageInterval.current = setInterval(rotateMessage, 8000);
    return () => clearInterval(messageInterval.current);
  }, [rotateMessage]);

  useEffect(() => {
    if (phase !== "countdown") return;
    const timer = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(timer);
          handleResult("survived");
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    fetch("/api/craving").then(r => r.json()).then(setStats);
  }, []);

  async function handleResult(result: "survived" | "gave_in") {
    const elapsed = Math.round((Date.now() - startTime.current) / 1000);
    const res = await fetch("/api/craving", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ result, duration_seconds: elapsed }),
    });
    const data = await res.json();
    setResultMessage(data.message);
    setStats({ ...stats!, total: data.total, survived: data.survived, rate: data.total > 0 ? Math.round((data.survived / data.total) * 100) : null, todayCount: (stats?.todayCount ?? 0) + 1, todaySurvived: (stats?.todaySurvived ?? 0) + (result === "survived" ? 1 : 0) });
    setPhase("result");
  }

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const progress = ((TIMER_SECONDS - remaining) / TIMER_SECONDS) * 100;

  if (phase === "result") {
    const survived = resultMessage.includes("勝") || resultMessage.includes("成功") || resultMessage.includes("価値");
    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className={`max-w-md w-full rounded-2xl p-8 text-center ${survived ? "bg-green-900" : "bg-gray-900"}`}>
          <span className="text-5xl">{survived ? "\u{1F3C6}" : "\u{1F91D}"}</span>
          <p className="text-white text-lg font-medium mt-4">{resultMessage}</p>
          {stats && stats.total > 1 && (
            <p className="text-white/60 text-sm mt-3">
              通算: {stats.survived}/{stats.total} 勝 ({stats.rate}%)
            </p>
          )}
          <button
            onClick={onClose}
            className="mt-6 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors"
          >
            閉じる
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
      <div className="max-w-md w-full">
        {/* Timer */}
        <div className="text-center mb-8">
          <div className="text-7xl font-bold text-white font-mono tracking-wider">
            {minutes}:{String(seconds).padStart(2, "0")}
          </div>
          <div className="mt-4 w-full bg-white/10 rounded-full h-2">
            <div
              className="bg-red-500 rounded-full h-2 transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white/40 text-xs mt-2">衝動は15分で消える。5分耐えろ。</p>
        </div>

        {/* Message */}
        <div className="bg-white/5 rounded-2xl p-6 mb-6">
          <p className="text-white text-lg leading-relaxed">{message}</p>
        </div>

        {/* Alternative action */}
        <div className="bg-orange-500/20 border border-orange-500/40 rounded-2xl p-5 mb-8">
          <p className="text-orange-300 text-sm font-medium mb-1">今すぐやれ:</p>
          <p className="text-white text-lg font-bold">{alternative}</p>
        </div>

        {/* Stats */}
        {stats && stats.total > 0 && (
          <div className="text-center mb-6">
            <p className="text-white/40 text-sm">
              過去の衝動: {stats.survived}/{stats.total} 回耐えた ({stats.rate}%)
              {stats.todayCount > 0 && ` | 今日: ${stats.todaySurvived}/${stats.todayCount}`}
            </p>
          </div>
        )}

        {/* Give in button - intentionally small and low contrast */}
        <div className="text-center">
          <button
            onClick={() => handleResult("gave_in")}
            className="text-white/20 hover:text-white/40 text-xs underline transition-colors"
          >
            それでもセブンに行く
          </button>
        </div>
      </div>
    </div>
  );
}
