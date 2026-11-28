"use client";

import { IndexedSegment } from "@/app/api/lectures/[id]/chat/route";
import { useEffect, useState } from "react";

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

  return (
    <div className="flex flex-col my-2 gap-3 overflow-y-auto">
      {data === undefined
        ? "Loading data..."
        : data.map((i) => (
            <p
              key={i.id}
              onClick={() => seekTo(i.startSeconds)}
              className={`border-l-4 text-base pl-2 cursor-pointer leading-relaxed ${
                currentTime < i.startSeconds || currentTime >= i.endSeconds
                  ? "text-slate-600 border-black"
                  : "text-white border-red-500"
              }`}
            >
              <span
                className={`mr-2 inline-block rounded-lg px-1.5 py-0.5 font-mono text-xs align-baseline ${
                  currentTime < i.startSeconds || currentTime >= i.endSeconds
                    ? "bg-slate-800 text-slate-500"
                    : "bg-slate-500 text-white"
                }`}
              >
                {secondsToString(i.startSeconds)}
              </span>
              {i.text}
            </p>
          ))}
    </div>
  );
}
