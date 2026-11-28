export interface TranscriptSegment {
  startSeconds: number;
  endSeconds: number;
  text: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface JumpPoint {
  segmentId: string;
  startSeconds: number;
  label: string;
}

export interface LectureAnswer {
  answer: string;
  jumpPoints: JumpPoint[];
}

export const MAX_QUESTION_LENGTH = 2_000;
export const MAX_ANSWER_LENGTH = 8_000;
export const MAX_HISTORY_MESSAGES = 8;
