"use client";

import { Ref } from "react";

interface VideoPlayerProps {
  videoRef: Ref<HTMLVideoElement>;
  onTimeUpdate?: (seconds: number) => void;
}

export function VideoPlayer({ videoRef, onTimeUpdate }: VideoPlayerProps) {
  return (
    <div className="rounded-lg border border-[#26313d] bg-black shadow-xl">
      <video
        ref={videoRef}
        controls
        onTimeUpdate={(e) => onTimeUpdate?.(e.currentTarget.currentTime)}
        className="relative aspect-video w-full"
      >
        <source
          src="https://cdn.truefilesize.com/mp4/sample-100mb.mp4"
          type="video/mp4"
        />
        <track
          src={"/mockTranscript.vtt"}
          kind="subtitles"
          srcLang="en"
          label="English"
          default
        />
      </video>
    </div>
  );
}
