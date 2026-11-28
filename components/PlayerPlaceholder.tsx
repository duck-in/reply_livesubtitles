"use client";

import React, { useState } from "react";
import type { MockStream } from "@/data/mockStreams";

interface PlayerPlaceholderProps {
  stream: MockStream;
}

export function PlayerPlaceholder({ stream }: PlayerPlaceholderProps) {
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(true);
  const [dualView, setDualView] = useState(true);

  return (
    <div className="overflow-hidden rounded-lg border border-[#26313d] bg-black shadow-xl">
      {/* 16:9 Video Area (No video playing yet — styled TUM-Live player placeholder) */}
      <div className="relative aspect-video w-full select-none bg-[#070a0d]">
        {/* Subtle grid / slide & cam layout preview */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${stream.thumbnailAccent}, transparent 60%)`,
          }}
        />

        <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#3070b3]/50 bg-[#161d24]/90 text-[#60a5fa] shadow-lg">
            <svg
              className="ml-1 h-7 w-7"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>

          <p className="mt-4 text-sm font-semibold text-white">
            {stream.isLive
              ? "Livestream Player Placeholder"
              : "VoD Player Placeholder"}
          </p>
          <p className="mt-1 max-w-md text-xs text-slate-400">
            No video source connected yet. Ready for HLS / WebRTC / demo video
            playback + live AI subtitle overlay.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-300">
            <span className="rounded border border-[#26313d] bg-[#161d24] px-2.5 py-1">
              Room: {stream.lectureHall}
            </span>
            <span className="rounded border border-[#26313d] bg-[#161d24] px-2.5 py-1">
              Audio: {stream.language}
            </span>
          </div>
        </div>

        {/* Simulated Live Subtitle Overlay Preview */}
        {subtitlesEnabled && (
          <div className="pointer-events-none absolute inset-x-0 bottom-14 flex justify-center px-4">
            <div className="max-w-2xl rounded bg-black/80 px-4 py-1.5 text-center text-xs text-slate-200 backdrop-blur-sm sm:text-sm">
              <span className="mr-2 rounded bg-[#3070b3]/30 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#60a5fa]">
                CC Preview
              </span>
              Live AI subtitles will appear here once the audio stream is
              connected...
            </div>
          </div>
        )}

        {/* Bottom Video.js-inspired Control Bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent px-4 pb-2.5 pt-6">
          {/* Progress bar */}
          <div className="mb-2.5 h-1 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className={`h-full rounded-full ${
                stream.isLive ? "w-full bg-red-600" : "w-2/5 bg-[#3070b3]"
              }`}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-200">
            {/* Left controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Play or pause"
                className="rounded p-1 transition hover:bg-white/10"
              >
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>

              <button
                type="button"
                aria-label="Mute or unmute"
                className="rounded p-1 transition hover:bg-white/10"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07"
                  />
                </svg>
              </button>

              {stream.isLive ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-red-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                  LIVE
                </span>
              ) : (
                <span className="font-mono text-[11px] text-slate-300">
                  00:34:12 / {stream.duration}
                </span>
              )}
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSubtitlesEnabled((v) => !v)}
                className={`rounded px-2 py-0.5 text-[11px] font-semibold transition ${
                  subtitlesEnabled
                    ? "bg-[#3070b3] text-white"
                    : "bg-white/10 text-slate-300 hover:bg-white/20"
                }`}
              >
                CC
              </button>
              <button
                type="button"
                onClick={() => setDualView((v) => !v)}
                className={`hidden rounded px-2 py-0.5 text-[11px] font-medium transition sm:inline-block ${
                  dualView
                    ? "bg-white/20 text-white"
                    : "bg-white/10 text-slate-300 hover:bg-white/20"
                }`}
              >
                Combined View
              </button>
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                1080p
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
