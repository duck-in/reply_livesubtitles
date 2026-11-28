"use client";

import { IndexedSegment } from "@/app/api/lectures/[id]/chat/route";
import type { SubtitleLanguage } from "@/components/VideoPlayer";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface TranscriptProps {
  lectureId: string;
  language?: SubtitleLanguage;
  currentTime: number;
  playCount?: number;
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

export function Transcript({
  lectureId,
  language = "de",
  currentTime,
  playCount = 0,
  seekTo,
}: TranscriptProps) {
  const [data, setData] = useState<IndexedSegment[] | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `/api/lectures/${encodeURIComponent(lectureId)}/transcript?language=${encodeURIComponent(language)}`,
      {
        signal: controller.signal,
      },
    )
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
  }, [lectureId, language]);

  const activeId =
    data?.find(
      (i) => currentTime >= i.startSeconds && currentTime < i.endSeconds,
    )?.id ?? null;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  useEffect(() => {
    if (isSearching) return;
    const container = listRef.current;
    const el = activeRef.current;
    if (!activeId || !container || !el || el.offsetParent === null) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const top =
      container.scrollTop +
      (elRect.top - containerRect.top) -
      (containerRect.height - elRect.height) / 2;

    container.scrollTo({ top, behavior: "smooth" });
  }, [activeId, isSearching, playCount]);

  if (data === undefined) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#223250] border-t-[#43b0f1]" />
      </div>
    );
  }

  const visibleSegments = isSearching
    ? data.filter(
        (i) =>
          i.text.toLowerCase().includes(normalizedQuery) ||
          secondsToString(i.startSeconds).includes(normalizedQuery),
      )
    : data;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-1.5 border-b border-[#223250] px-2.5 py-2">
        <input
          type="text"
          aria-label="Search transcript"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search transcript..."
          className="min-w-0 flex-1 rounded-md border border-[#223250] bg-[#0b111e] px-2.5 py-1 text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-[#43b0f1]"
        />
        <button
          type="button"
          onClick={() => setSearchQuery("")}
          disabled={!searchQuery}
          title="Clear search"
          aria-label="Clear transcript search"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#223250] bg-[#0b111e] p-1 text-slate-300 transition hover:border-[#43b0f1] hover:text-white disabled:cursor-default disabled:opacity-40 disabled:hover:border-[#223250] disabled:hover:text-slate-300"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        ref={listRef}
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-1 py-2"
      >
        {visibleSegments.length > 0 ? (
          visibleSegments.map((i) => {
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
          })
        ) : (
          <p className="px-3 py-4 text-center text-xs text-slate-400">
            No matching transcript segments.
          </p>
        )}
      </div>
    </div>
  );
}
