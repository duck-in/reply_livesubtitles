"use client";

import { SubmitEvent, useEffect, useRef, useState } from "react";
import {
  MAX_HISTORY_MESSAGES,
  MAX_QUESTION_LENGTH,
  type ChatMessage,
  type JumpPoint,
  type LectureAnswer,
} from "@/lib/lectureChat";
import { Send } from "lucide-react";

interface LectureChatProps {
  lectureId: string;
  onSeek: (seconds: number) => boolean;
}

interface DisplayMessage extends ChatMessage {
  id: string;
  jumpPoints?: JumpPoint[];
}

function formatTimestamp(seconds: number): string {
  const totalSeconds = Math.floor(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainder = totalSeconds % 60;
  const time = `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  return hours > 0 ? `${hours}:${time}` : time;
}

export function LectureChat({ lectureId, onSeek }: LectureChatProps) {
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [seekError, setSeekError] = useState<string | null>(null);
  const conversationRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const conversation = conversationRef.current;
    if (conversation) {
      conversation.scrollTop = conversation.scrollHeight;
    }
  }, [messages, pending]);

  const wasPendingRef = useRef(false);

  useEffect(() => {
    if (wasPendingRef.current && pending == null) {
      textareaRef.current?.focus();
    }
    wasPendingRef.current = pending != null;
  }, [pending]);

  async function sendQuestion(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim();
    if (!text || pending) return;

    setPending(text);
    setQuestion("");
    setError(null);
    setSeekError(null);
    try {
      const history = messages
        .slice(-MAX_HISTORY_MESSAGES)
        .map(({ role, content }) => ({ role, content }));
      const response = await fetch(
        `/api/lectures/${encodeURIComponent(lectureId)}/chat`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: text, history }),
        },
      );
      const result = (await response.json()) as
        | LectureAnswer
        | { error: string };
      if (!response.ok || "error" in result) {
        setError(
          "error" in result
            ? result.error
            : "Could not get an answer. Please try again.",
        );
        setQuestion(text);
        return;
      }
      setMessages((previous) => [
        ...previous,
        { id: crypto.randomUUID(), role: "user", content: text },
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.answer,
          jumpPoints: result.jumpPoints,
        },
      ]);
    } catch {
      setError("Could not connect to the lecture assistant. Please try again.");
      setQuestion(text);
    } finally {
      setPending(null);
    }
  }

  function jumpTo(seconds: number) {
    setSeekError(
      onSeek(seconds)
        ? null
        : "This part of the recording is not currently seekable.",
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col text-sm">
      <div
        ref={conversationRef}
        role="log"
        aria-label="Lecture conversation"
        className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4"
      >
        {messages.length === 0 && (
          <p className="text-slate-400">
            Ask a question about this lecture. I can explain concepts and show
            where they are discussed in the video.
          </p>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.role === "user"
                ? "ml-7 rounded-lg bg-blue-900 p-3"
                : "rounded-lg bg-white p-3 mr-7 space-y-2"
            }
          >
            <p
              className={`whitespace-pre-wrap break-words leading-relaxed ${message.role === "user" ? "text-slate-100" : "text-black"}`}
            >
              {message.content}
            </p>
            {message.jumpPoints?.map((point) => (
              <button
                key={point.segmentId}
                type="button"
                onClick={() => jumpTo(point.startSeconds)}
                className="cursor-pointer flex w-full items-start gap-2 rounded-md border border-[#1264bd] px-3 py-2 text-left text-xs hover:border-[#60a5fa] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="shrink-0 font-mono text-[#1667c9]">
                  {formatTimestamp(point.startSeconds)}
                </span>
                <span className="break-words text-black">{point.label}</span>
              </button>
            ))}
          </div>
        ))}
        {pending != null && (
          <div className="space-y-2">
            <p className="whitespace-pre-wrap ml-7 break-words rounded-lg bg-blue-900 p-3">
              {pending}
            </p>
            <p role="status" className="text-slate-400">
              Reading the lecture
              <span aria-hidden="true">
                {[0, 200, 400].map((delay) => (
                  <span
                    key={delay}
                    className="inline-block animate-[typing-dot_1.4s_infinite]"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    .
                  </span>
                ))}
              </span>
            </p>
          </div>
        )}
      </div>
      <form
        onSubmit={sendQuestion}
        className="space-y-2 border-t border-[#26313d] p-3"
      >
        {seekError && (
          <p role="alert" className="text-xs text-red-300">
            {seekError}
          </p>
        )}
        {error && (
          <p role="alert" className="text-xs text-red-300">
            {error}
          </p>
        )}
        <div className="flex items-center gap-2">
          <textarea
            ref={textareaRef}
            aria-label="Question about the lecture"
            placeholder="Ask about this lecture..."
            rows={3}
            maxLength={MAX_QUESTION_LENGTH}
            value={question}
            disabled={pending != null}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            className="relative w-full resize-none rounded-md border border-[#26313d] bg-[#11171d] p-2 text-white outline-none focus:border-[#60a5fa]"
          />
        </div>
        <button type="submit" className="hidden"></button>
      </form>
    </div>
  );
}
