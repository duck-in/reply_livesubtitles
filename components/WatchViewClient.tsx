"use client";

import React, { Dispatch, SetStateAction, useState } from "react";
import Link from "next/link";
import type { MockStream } from "@/data/mockStreams";
import { TumLiveShell } from "@/components/TumLiveShell";
import { PlayerPlaceholder } from "@/components/PlayerPlaceholder";
import {
  Download,
  LucideSwitchCamera,
  Share2,
  Link as LinkIcon,
  Keyboard,
  TriangleExclamationPoint,
  X,
} from "lucide-react";
import { Tab, TAB_CONTENT } from "./tabs";

interface WatchViewClientProps {
  stream: MockStream;
}

interface TabHeaderProps {
  tab: Tab;
  selectedTab: Tab;
  setSelectedTab: Dispatch<SetStateAction<Tab>>;
}

interface TabContentProps {
  tab: Tab;
  selectedTab: Tab;
}

function TabHeader({ tab, selectedTab, setSelectedTab }: TabHeaderProps) {
  return (
    <button
      onClick={() => setSelectedTab(tab)}
      className={`py-3 transition cursor-pointer ${
        selectedTab === tab
          ? "border-b-2 border-[#3070b3] bg-[#161d24] text-white"
          : "text-slate-400 hover:text-slate-200"
      }`}
    >
      {tab.toUpperCase()}
    </button>
  );
}

export function WatchViewClient({ stream }: WatchViewClientProps) {
  const [selectedTab, setSelectedTab] = useState<Tab>("bookmarks");
  const [panelOpen, setPanelOpen] = useState<boolean>(false);

  return (
    <TumLiveShell leftBar={false}>
      <div className="ml-15 mr-5 flex flex-col gap-6 p-4 sm:p-6 xl:flex-row">
        <div className="min-w-0 max-w-300 flex-1 space-y-5">
          {/* Video Player Placeholder */}
          <PlayerPlaceholder stream={stream} />

          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div>
                <h1 className="text-2xl line-clamp-2 font-bold text-white">
                  {stream.title}
                </h1>
                <p className="text-base text-slate-500">{stream.lecturer}</p>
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
                  className="rounded-md border border-[#26313d] bg-[#0f1419] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#3070b3] hover:text-white"
                >
                  Panels
                </button>
              </div>
            )}
          </div>

          <div>
            <div className="flex h-fit w-fit items-center gap-1 whitespace-nowrap rounded-lg bg-[#202433] px-3 py-1 dark:bg-secondary-light">
              <button
                className="group text-4 hover:text-1 flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-black/5 active:scale-95 dark:hover:bg-white/10"
                title="Share"
              >
                <Share2 />
              </button>
              <div className="relative inline-block">
                <button
                  className="group text-4 hover:text-1 flex h-8 items-center justify-center rounded transition-colors hover:bg-black/5 active:scale-95 dark:hover:bg-white/10 w-8"
                  title="Attachments and downloads"
                >
                  <Download />
                </button>
              </div>
              <div className="relative inline-block">
                <button
                  className="group text-4 hover:text-1 flex h-8 items-center justify-center rounded transition-colors hover:bg-black/5 active:scale-95 dark:hover:bg-white/10 min-w-0 gap-1.5 px-2"
                  title="Change view, current: Combined view"
                >
                  <LucideSwitchCamera />
                </button>
              </div>
              <button
                type="button"
                className="group text-4 hover:text-1 flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-black/5 active:scale-95 dark:hover:bg-white/10"
                title="Keyboard shortcuts"
                aria-label="Keyboard shortcuts"
              >
                <LinkIcon />
              </button>
              <button
                type="button"
                className="group text-4 hover:text-1 flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-black/5 active:scale-95 dark:hover:bg-white/10"
                title="Issues with the stream? Report a problem"
                aria-label="Report a problem"
              >
                <Keyboard />
              </button>
              <button
                className="group text-4 hover:text-1 flex h-8 w-8 items-center justify-center rounded transition-colors hover:bg-black/5 active:scale-95 dark:hover:bg-white/10"
                title="Issues with the stream? Report a problem"
                aria-label="Report a problem"
              >
                <TriangleExclamationPoint />
              </button>
            </div>
          </div>
        </div>

        {panelOpen && (
          <aside className="flex h-150 w-full shrink-0 flex-col overflow-hidden rounded-lg border border-[#26313d] bg-[#161d24] xl:h-[calc(100vh-6.5rem)] xl:w-96">
            {/* Sidebar Tabs */}

            <div className="flex justify-end border-b py-1.5 pr-1 border-[#26313d] bg-[#11171d] text-xs font-semibold">
              <X
                onClick={() => setPanelOpen(false)}
                className="cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-5 border-b border-[#26313d] bg-[#11171d] text-xs font-semibold">
              <TabHeader
                tab={"bookmarks"}
                selectedTab={selectedTab}
                setSelectedTab={setSelectedTab}
              />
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
                tab={"ai"}
                selectedTab={selectedTab}
                setSelectedTab={setSelectedTab}
              />
            </div>
            {TAB_CONTENT[selectedTab]}
          </aside>
        )}
      </div>
    </TumLiveShell>
  );
}
