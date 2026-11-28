"use client";

import { Ref } from "react";

interface VideoPlayerProps {
  videoRef: Ref<HTMLVideoElement>;
  onTimeUpdate?: (seconds: number) => void;
}

export function VideoPlayer({ videoRef, onTimeUpdate }: VideoPlayerProps) {
  return (
    <div className="rounded-lg border border-[#223250] bg-black shadow-xl overflow-hidden">
      <video
        ref={videoRef}
        controls
        onTimeUpdate={(e) => onTimeUpdate?.(e.currentTarget.currentTime)}
        className="relative aspect-video w-full"
      >
        <source src="/lecture.mp4" type="video/mp4" />
        <track
          src={"/lecture_transcript.vtt"}
          kind="subtitles"
          srcLang="en"
          label="English"
          default
        />
      </video>
    </div>
  );
}
