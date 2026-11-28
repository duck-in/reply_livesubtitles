import Link from "next/link";
import type { MockStream } from "@/data/mockStreams";

interface StreamCardProps {
  stream: MockStream;
}

export function StreamCard({ stream }: StreamCardProps) {
  return (
    <Link href={`/watch/${stream.id}`} className="group block">
      {/* 16:9 Borderless Thumbnail (matching live.rbg.tum.de) */}
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#111a2c] ring-1 ring-white/10 transition group-hover:ring-[#43b0f1]/80">
        {/* Simulated Lecture Slide Background */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            background: `radial-gradient(circle at 25% 30%, ${stream.thumbnailAccent}, transparent 65%)`,
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-3.5">
          {/* Slide Header Mockup */}
          <div className="w-[66%] space-y-1.5">
            <span className="inline-block rounded bg-[#002e6b] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#43b0f1] ring-1 ring-[#43b0f1]/30">
              {stream.courseCode}
            </span>
            <p className="line-clamp-2 text-[11px] font-medium leading-snug text-slate-200">
              {stream.title}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
            <span>{stream.lectureHall.split(" (")[0]}</span>
          </div>
        </div>

        {/* Top-Right Lecturer Camera PiP Inset (just like TUM-Live) */}
        <div className="absolute right-1.5 top-1.5 flex aspect-video w-[27%] items-center justify-center rounded border border-white/10 bg-[#0b111e]/90 text-[9px] font-medium tracking-wider text-slate-400 shadow">
          CAM
        </div>

        {/* Bottom-Right Duration Pill */}
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[11px] font-medium text-white">
          {stream.duration}
        </span>
      </div>

      {/* Clean Text Metadata Below Thumbnail */}
      <div className="mt-2.5 space-y-0.5">
        <p className="truncate text-xs text-slate-400">
          ({stream.courseCode}) {stream.courseName}
        </p>
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-100 transition group-hover:text-[#43b0f1]">
          {stream.title}
        </h3>
        <p className="pt-0.5 text-xs text-slate-500">{stream.dateLabel}</p>
      </div>
    </Link>
  );
}
