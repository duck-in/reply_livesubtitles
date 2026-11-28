"use client";

import { RefObject, useEffect } from "react";

export type SubtitleLanguage = "de" | "en" | "it";

interface VideoPlayerProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  onTimeUpdate?: (seconds: number) => void;
  onPlay?: () => void;
  onSubtitleChange?: (language: SubtitleLanguage) => void;
}

export function VideoPlayer({
  videoRef,
  onTimeUpdate,
  onPlay,
  onSubtitleChange,
}: VideoPlayerProps) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTrackChange = () => {
      const activeTrack = Array.from(video.textTracks).find(
        (track) => track.mode === "showing",
      );
      if (
        activeTrack?.language === "de" ||
        activeTrack?.language === "en" ||
        activeTrack?.language === "it"
      ) {
        onSubtitleChange?.(activeTrack.language);
      }
    };

    const tracks = video.textTracks;
    tracks.addEventListener("change", handleTrackChange);
    return () => tracks.removeEventListener("change", handleTrackChange);
  }, [videoRef, onSubtitleChange]);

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
