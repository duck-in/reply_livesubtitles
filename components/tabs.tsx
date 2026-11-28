import type { JSX } from "react";

export type Tab =
  | "bookmarks"
  | "sections"
  | "playlist"
  | "transcript"
  | "ai teacher";

export const TAB_CONTENT: Record<
  Exclude<Tab, "ai teacher" | "transcript">,
  JSX.Element
> = {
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
};
