"use client";

import { IndexedSegment } from "@/app/api/lectures/[id]/chat/route";
import { useEffect, useRef, useState } from "react";

interface TranscriptProps {
  currentTime: number;
  seekTo: (seconds: number) => boolean;
}

function secondsToString(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  const mm = String(mins).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");
  return hrs > 0
    ? `${String(hrs).padStart(2, "0")}:${mm}:${ss}`
    : `${mm}:${ss}`;
}

export function Transcript({ currentTime, seekTo }: TranscriptProps) {
  const [data, setData] = useState<IndexedSegment[] | undefined>(undefined);
  const activeRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/lectures/0/transcript", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch transcript: ${res.status}`);
        }
        return res.json();
      })
      .then((segments: IndexedSegment[]) => {
        setData(segments);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Failed to load transcript:", err);
        }
      });

    return () => controller.abort();
  }, []);

  const activeId =
    data?.find(
      (i) => currentTime >= i.startSeconds && currentTime < i.endSeconds,
    )?.id ?? null;

  useEffect(() => {
    const el = activeRef.current;
    if (!activeId || !el || el.offsetParent === null) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activeId]);

  if (data === undefined) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#223250] border-t-[#43b0f1]" />
      </div>
    );
  }

  return (
    <div className="flex flex-col my-2 gap-3 overflow-y-auto px-1">
      {data.map((i) => {
        const isActive = i.id === activeId;
        return (
          <p
            key={i.id}
            ref={isActive ? activeRef : null}
            onClick={() => seekTo(i.startSeconds)}
            className={`border-l-4 text-base pl-2.5 cursor-pointer leading-relaxed transition-colors ${
              isActive
                ? "text-white border-[#bf3232]"
                : "text-slate-400 border-transparent hover:text-slate-200"
            }`}
          >
            <span
              className={`mr-2 inline-block rounded-md px-1.5 py-0.5 font-mono text-xs align-baseline ${
                isActive
                  ? "bg-[#43b0f1] text-[#0b111e] font-semibold"
                  : "bg-[#1b2944] text-slate-400"
              }`}
            >
              {secondsToString(i.startSeconds)}
            </span>
            {i.text}
          </p>
        );
      })}
    </div>
  );
}
