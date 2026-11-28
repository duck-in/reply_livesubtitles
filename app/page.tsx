"use client";

import React, { useMemo, useState } from "react";
import { TumLiveShell } from "@/components/TumLiveShell";
import { StreamCard } from "@/components/StreamCard";
import { MOCK_STREAMS } from "@/data/mockStreams";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStreams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MOCK_STREAMS;
    return MOCK_STREAMS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.courseName.toLowerCase().includes(q) ||
        s.courseCode.toLowerCase().includes(q) ||
        s.lecturer.toLowerCase().includes(q) ||
        s.lectureHall.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const liveStreams = filteredStreams.filter((s) => s.isLive);
  const vodStreams = filteredStreams.filter((s) => !s.isLive);

  return (
    <TumLiveShell searchQuery={searchQuery} onSearchChange={setSearchQuery}>
      <div className="flex min-h-full flex-col justify-between px-4 pb-6 pt-4 sm:px-8">
        <div className="space-y-8">
          {/* Greeting */}
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Moin, nice to see you! 👋
          </h1>

          {/* Row 1: Livestreams (above Recent VODs) */}
          <section id="livestreams" className="space-y-3.5">
            <h2 className="text-base font-semibold text-slate-100">
              Livestreams
            </h2>

            {liveStreams.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {liveStreams.map((stream) => (
                  <StreamCard key={stream.id} stream={stream} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">
                No livestreams match your search.
              </p>
            )}
          </section>

          {/* Row 2: Recent VODs */}
          <section id="recent-vods" className="space-y-3.5">
            <h2 className="text-base font-semibold text-slate-100">
              Recent VODs
            </h2>

            {vodStreams.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {vodStreams.map((stream) => (
                  <StreamCard key={stream.id} stream={stream} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">
                No recent VODs match your search.
              </p>
            )}
          </section>
        </div>

        {/* Bottom-right gocast version footer */}
        <div className="mt-12 flex items-center justify-end gap-2 text-[11px] text-slate-500">
          <span>gocast@prototype</span>
        </div>
      </div>
    </TumLiveShell>
  );
}
