"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOCK_STREAMS } from "@/data/mockStreams";

interface TumLiveShellProps {
  children: React.ReactNode;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  leftBar?: boolean;
}

export function TumLiveShell({
  children,
  searchQuery = "",
  onSearchChange,
  leftBar = true,
}: TumLiveShellProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [showAllSemesters, setShowAllSemesters] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#11131a] text-slate-100">
      {/* Top Header matching live.rbg.tum.de */}
      <header className="flex h-14 shrink-0 items-center justify-between bg-[#11131a] px-4 sm:px-6">
        <div className="flex items-center gap-4">
          {/* TUM-Live Logo: Blue TUM mark + small red LIVE tag */}
          <Link href="/" className="relative flex items-center group">
            <svg
              className="h-6 w-12 text-[#3070b3] transition group-hover:text-[#4489d3]"
              viewBox="0 0 74 38"
              fill="currentColor"
              aria-label="TUM-Live"
            >
              <path d="M0 0h28v7H18v31h-7V7H0V0zm32 0h7v31h11V0h7v31h10V0h7v38H32V0z" />
            </svg>
            <span className=" -ml-3.5 mt-4 rounded-[3px] bg-red-600 px-1 py-[1px] text-[9px] font-extrabold leading-none tracking-wider text-white">
              LIVE
            </span>
          </Link>

          {/* Search Icon + Expandable Input (just like TUM-Live top-left) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search courses and lectures"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-[#1d2130] hover:text-white"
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
                  d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                />
              </svg>
            </button>

            {(searchOpen || searchQuery.length > 0) && (
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Search courses or lectures..."
                className="w-48 rounded-md border border-[#232838] bg-[#161923] px-3 py-1 text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-[#3070b3] sm:w-64"
              />
            )}
          </div>
        </div>

        {/* Right Icons: Notification Bell + User Avatar */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition hover:bg-[#1d2130] hover:text-white"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 006 14h12a1 1 0 00.707-1.707L18 11.586V8a6 6 0 00-6-6zm0 18a3 3 0 01-2.83-2h5.66A3 3 0 0112 20z" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="User profile"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3070b3]/60 bg-[#161923] text-[#60a5fa] transition hover:border-[#60a5fa]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Layout: Minimal Left Sidebar + Content */}
      <div className="flex min-h-0 flex-1">
        {leftBar && (
          <aside className="hidden w-60 shrink-0 flex-col justify-between bg-[#11131a] px-4 pb-4 pt-3 lg:flex">
            <div className="space-y-6 overflow-y-auto pr-1">
              {/* Semesters */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 px-2 text-xs font-semibold text-slate-200">
                  <svg
                    className="h-3.5 w-3.5 text-slate-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Semesters
                </div>

                <div className="space-y-1">
                  <Link
                    href="/"
                    className="block rounded-lg bg-[#232846] px-3 py-2 text-xs font-medium text-white"
                  >
                    Winter 2026/27
                  </Link>

                  {showAllSemesters && (
                    <div className="space-y-1 pt-1">
                      <span className="block rounded-lg px-3 py-1.5 text-xs text-slate-400 hover:bg-[#161923] hover:text-slate-200 cursor-pointer">
                        Summer 2026
                      </span>
                      <span className="block rounded-lg px-3 py-1.5 text-xs text-slate-400 hover:bg-[#161923] hover:text-slate-200 cursor-pointer">
                        Winter 2025/26
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowAllSemesters((v) => !v)}
                    className="mt-1 flex items-center gap-2 px-3 py-1.5 text-xs text-slate-400 transition hover:text-slate-200"
                  >
                    <svg
                      className={`h-3 w-3 transition-transform ${
                        showAllSemesters ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                    Show all
                  </button>
                </div>
              </div>

              {/* Public Courses */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 px-2 text-xs font-semibold text-slate-200">
                  <svg
                    className="h-3.5 w-3.5 text-slate-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  Public Courses
                </div>

                <div className="space-y-1.5">
                  {MOCK_STREAMS.map((stream) => {
                    const active = pathname === `/watch/${stream.id}`;
                    return (
                      <Link
                        key={stream.id}
                        href={`/watch/${stream.id}`}
                        className={`block rounded-md px-2 py-1.5 text-xs leading-snug transition ${
                          active
                            ? "bg-[#232846] text-white font-medium"
                            : "text-slate-400 hover:bg-[#161923] hover:text-slate-200"
                        }`}
                      >
                        ({stream.courseCode}) {stream.courseName}
                      </Link>
                    );
                  })}
                </div>

                <Link
                  href="/#recent-vods"
                  className="mt-2.5 flex items-center gap-1.5 px-2 py-1 text-xs text-slate-400 transition hover:text-slate-200"
                >
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                  Show all public courses
                </Link>
              </div>
            </div>

            {/* Bottom Sidebar Footer */}
            <div className="flex flex-wrap gap-x-3 gap-y-1 pt-4 text-[11px] text-slate-500">
              <span className="cursor-pointer hover:text-slate-300">About</span>
              <span className="cursor-pointer hover:text-slate-300">
                Data Privacy
              </span>
              <span className="cursor-pointer hover:text-slate-300">
                Imprint
              </span>
              <span className="cursor-pointer hover:text-slate-300">Wiki</span>
            </div>
          </aside>
        )}

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto bg-[#11131a]">{children}</main>
      </div>
    </div>
  );
}
