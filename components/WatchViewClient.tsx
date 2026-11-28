"use client";

import { type Dispatch, type SetStateAction, useRef, useState } from "react";
import type { MockStream } from "@/data/mockStreams";
import { TumLiveShell } from "@/components/TumLiveShell";
import { VideoPlayer } from "@/components/VideoPlayer";
import {
  Download,
  LucideSwitchCamera,
  Share2,
  Link as LinkIcon,
  Keyboard,
  TriangleExclamationPoint,
  X,
} from "lucide-react";
import { type Tab, TAB_CONTENT } from "./tabs";
import { LectureChat } from "./LectureChat";
import { Transcript } from "./Transcript";

interface WatchViewClientProps {
  stream: MockStream;
}

interface TabHeaderProps {
  tab: Tab;
  selectedTab: Tab;
  setSelectedTab: Dispatch<SetStateAction<Tab>>;
}

function TabHeader({ tab, selectedTab, setSelectedTab }: TabHeaderProps) {
  return (
    <button
      onClick={() => setSelectedTab(tab)}
      className={`py-3 transition cursor-pointer ${
        selectedTab === tab
          ? "border-b-2 border-[#43b0f1] bg-[#152036] text-white"
          : "text-slate-400 hover:text-slate-200"
      }`}
    >
      {tab.toUpperCase()}
    </button>
  );
}

export function WatchViewClient({ stream }: WatchViewClientProps) {
  const [selectedTab, setSelectedTab] = useState<Tab>("sections");
  const [panelOpen, setPanelOpen] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  function seekTo(seconds: number): boolean {
    const video = videoRef.current;
    if (
      !video ||
      !Number.isFinite(seconds) ||
      seconds < 0 ||
      video.readyState === 0
    ) {
      return false;
    }
    // Check the actual seekable range, including the DVR window of live streams.
    for (let index = 0; index < video.seekable.length; index += 1) {
      if (
        seconds >= video.seekable.start(index) &&
        seconds <= video.seekable.end(index)
      ) {
        video.currentTime = seconds;
        setCurrentTime(seconds);
        return true;
      }
    }
    return false;
  }

  return (
    <TumLiveShell leftBar={false}>
      <div className="ml-15 mr-5 flex flex-col gap-6 p-4 sm:p-6 xl:flex-row">
        <div className="min-w-0 max-w-300 flex-1 space-y-5">
          <VideoPlayer videoRef={videoRef} onTimeUpdate={setCurrentTime} />

          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div>
                <h1 className="text-2xl line-clamp-2 font-bold text-white">
                  {stream.title}
                </h1>
                <p className="text-base text-slate-400">{stream.lecturer}</p>
                <p className="flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
                  <span>{stream.dateLabel}</span>
                  <span>·</span>
                  <span>{stream.lectureHall}</span>
                </p>
              </div>
            </div>

            {!panelOpen && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => setPanelOpen(true)}
                  className="cursor-pointer rounded-md border border-[#223250] bg-[#111a2c] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#43b0f1] hover:text-white"
                >
                  Panels
                </button>
              </div>
            )}
          </div>

          <div>
            <div className="flex h-fit w-fit items-center gap-1 whitespace-nowrap rounded-lg border border-[#223250] bg-[#111a2c] px-3 py-1 text-slate-300">
              <button
                className="group flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-[#1b2944] hover:text-white active:scale-95"
                title="Share"
              >
                <Share2 />
              </button>
              <div className="relative inline-block">
                <button
                  className="group flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-[#1b2944] hover:text-white active:scale-95"
                  title="Attachments and downloads"
                >
                  <Download />
                </button>
              </div>
              <div className="relative inline-block">
                <button
                  className="group flex h-8 min-w-0 items-center justify-center gap-1.5 rounded px-2 transition-colors hover:bg-[#1b2944] hover:text-white active:scale-95"
                  title="Change view, current: Combined view"
                >
                  <LucideSwitchCamera />
                </button>
              </div>
              <button
                type="button"
                className="group flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-[#1b2944] hover:text-white active:scale-95"
                title="Keyboard shortcuts"
                aria-label="Keyboard shortcuts"
              >
                <LinkIcon />
              </button>
              <button
                type="button"
                className="group flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-[#1b2944] hover:text-white active:scale-95"
                title="Issues with the stream? Report a problem"
                aria-label="Report a problem"
              >
                <Keyboard />
              </button>
              <button
                className="group flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-[#bf3232]/20 hover:text-[#bf3232] active:scale-95"
                title="Issues with the stream? Report a problem"
                aria-label="Report a problem"
              >
                <TriangleExclamationPoint />
              </button>
            </div>
          </div>
        </div>

        <aside
          className={`${panelOpen ? "flex" : "hidden"} h-150 w-full shrink-0 flex-col overflow-hidden rounded-lg border border-[#223250] bg-[#111a2c] xl:h-[calc(100vh-6.5rem)] xl:w-96`}
        >
          {/* Sidebar Tabs */}

          <div className="flex justify-end border-b border-[#223250] bg-[#0e1525] py-1.5 pr-1 text-xs font-semibold text-slate-300">
            <X onClick={() => setPanelOpen(false)} className="cursor-pointer hover:text-white" />
          </div>

          <div className="grid grid-cols-4 border-b border-[#223250] bg-[#0e1525] text-xs font-semibold">
            <TabHeader
              tab={"sections"}
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
            />
            <TabHeader
              tab={"playlist"}
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
            />
            <TabHeader
              tab={"transcript"}
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
            />
            <TabHeader
              tab={"ai teacher"}
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
            />
          </div>
          {selectedTab !== "ai teacher" &&
            selectedTab !== "transcript" &&
            TAB_CONTENT[selectedTab]}
          {selectedTab === "ai teacher" ? (
            <div className={"flex min-h-0 flex-1 flex-col"}>
              <LectureChat
                key={stream.id}
                lectureId={stream.id}
                onSeek={seekTo}
              />
            </div>
          ) : selectedTab === "transcript" ? (
            <div className={"flex min-h-0 flex-1 flex-col"}>
              <Transcript currentTime={currentTime} seekTo={seekTo} />
            </div>
          ) : null}
        </aside>
      </div>
    </TumLiveShell>
  );
}
