"use client";

import { Ref } from "react";

interface VideoPlayerProps {
  videoRef: Ref<HTMLVideoElement>;
  onTimeUpdate?: (seconds: number) => void;
  onPlay?: () => void;
}

export function VideoPlayer({
  videoRef,
  onTimeUpdate,
  onPlay,
}: VideoPlayerProps) {
  return (
    <div className="rounded-lg border border-[#223250] bg-black shadow-xl overflow-hidden">
      <video
        ref={videoRef}
        controls
        onTimeUpdate={(e) => onTimeUpdate?.(e.currentTarget.currentTime)}
        onPlay={onPlay}
        className="relative aspect-video w-full"
      >
        <source src="/lecture.mp4" type="video/mp4" />
        <track
          src={"/lecture_transcript.vtt"}
          kind="subtitles"
          srcLang="de"
          label="Deutsch"
          default
        />
        <track
          src={"/lecture_transcript_en.vtt"}
          kind="subtitles"
          srcLang="en"
          label="English"
        />
        <track
          src={"/lecture_transcript_it.vtt"}
          kind="subtitles"
          srcLang="it"
          label="Italiano"
        />
      </video>
    </div>
  );
}
