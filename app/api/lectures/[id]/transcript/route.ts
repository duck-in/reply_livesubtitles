import { NextResponse } from "next/server";
import { loadTranscript } from "../chat/route";

export async function GET() {
  const data = await loadTranscript("public");

  return NextResponse.json(data);
}
