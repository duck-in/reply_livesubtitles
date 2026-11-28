import type { JSX } from "react";

export type Tab = "bookmarks" | "sections" | "playlist" | "transcript" | "ai";

export const TAB_CONTENT: Record<Exclude<Tab, "ai">, JSX.Element> = {
  bookmarks: (
    <div className="flex items-start justify-center pt-5">No bookmarks</div>
  ),
  sections: (
    <div className="flex items-start justify-center pt-5">No Sections</div>
  ),
  playlist: (
    <div className="flex items-start justify-center pt-5">
      Not part of playlist
    </div>
  ),
  transcript: (
    <div className="flex items-start justify-center pt-5">
      TODO Transcript goes here
    </div>
  ),
};
