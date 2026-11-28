import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TUM-Live | Lecture Streaming & VoD",
  description:
    "TUM-Live prototype clone for live lecture transcription and AI-assisted learning.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full bg-[#11131a] text-slate-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
