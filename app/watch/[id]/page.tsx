import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MOCK_STREAMS, getStreamById } from "@/data/mockStreams";
import { WatchViewClient } from "@/components/WatchViewClient";

export function generateStaticParams() {
  return MOCK_STREAMS.map((stream) => ({ id: stream.id }));
}

async function WatchContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const stream = getStreamById(id);

  if (!stream) {
    notFound();
  }

  return <WatchViewClient stream={stream} />;
}

export default function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#11131a] text-sm text-slate-400">
          Loading stream...
        </div>
      }
    >
      <WatchContent params={params} />
    </Suspense>
  );
}
