import type { JSX } from "react";

export type Tab = "sections" | "playlist" | "transcript" | "ai teacher";

export const TAB_CONTENT: Record<
  Exclude<Tab, "ai teacher" | "transcript">,
  JSX.Element
> = {
  sections: (
    <div className="flex items-start justify-center pt-5">No Sections</div>
  ),
  playlist: (
    <div className="flex items-start justify-center pt-5">
      Not part of playlist
    </div>
  ),
};
