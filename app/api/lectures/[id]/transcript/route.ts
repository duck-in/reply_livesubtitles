import { NextResponse } from "next/server";
import { loadTranscript } from "../chat/route";

export async function GET(request: Request) {
  const lang = new URL(request.url).searchParams.get("language");
  const language = lang === "en" || lang === "it" ? lang : undefined;
  const data = await loadTranscript("public", language);

  return NextResponse.json(data);
}
