"use client";

import { Ref } from "react";

export function VideoPlayer({ videoRef }: { videoRef: Ref<HTMLVideoElement> }) {
  return (
    <div className="rounded-lg border border-[#26313d] bg-black shadow-xl">
      <video ref={videoRef} controls className="relative aspect-video w-full">
        <source
          src="https://cdn.truefilesize.com/mp4/sample-100mb.mp4"
          type="video/mp4"
        />
        <track
          src={"/brooklyn_99_subtitles.vtt"}
          kind="subtitles"
          srcLang="en"
          label="English"
          default
        />
      </video>
    </div>
  );
}
