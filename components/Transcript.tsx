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
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-cyan-400" />
      </div>
    );
  }

  return (
    <div className="flex flex-col my-2 gap-3 overflow-y-auto">
      {data.map((i) => {
        const isActive = i.id === activeId;
        return (
          <p
            key={i.id}
            ref={isActive ? activeRef : null}
            onClick={() => seekTo(i.startSeconds)}
            className={`border-l-4 text-base pl-2 cursor-pointer leading-relaxed ${
              isActive
                ? "text-white border-red-500"
                : "text-slate-600 border-black"
            }`}
          >
            <span
              className={`mr-2 inline-block rounded-lg px-1.5 py-0.5 font-mono text-xs align-baseline ${
                isActive
                  ? "bg-slate-500 text-white"
                  : "bg-slate-800 text-slate-500"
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
