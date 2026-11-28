export interface MockChatMessage {
  id: string;
  author: string;
  role?: "student" | "lecturer" | "tutor";
  timestamp: string;
  message: string;
}

export interface MockStream {
  /** URL slug used for /watch/[id] */
  id: string;
  /** Course code, e.g. IN2346 */
  courseCode: string;
  /** Course name */
  courseName: string;
  /** Specific lecture / stream title */
  title: string;
  /** Professor or lecturer name */
  lecturer: string;
  /** Lecture hall / room */
  lectureHall: string;
  /** Semester tag */
  semester: string;
  /** Primary spoken language */
  language: "English" | "German" | "German / English";
  /** Whether the stream is currently live or a VoD recording */
  isLive: boolean;
  /** Viewer count (for live) or view count (for VoD) */
  viewers: number;
  /** Display date/time string */
  dateLabel: string;
  /** Duration string (used for VoD or elapsed time for Live) */
  duration: string;
  /** Optional browser-playable video source, on the transcript timeline. */
  videoUrl?: string;
  /** Accent color for the thumbnail placeholder */
  thumbnailAccent: string;
  /** Short lecture description shown below the player */
  description: string;
  /** Key technical topics (great preview for future OCR/vocab biasing) */
  topics: string[];
  /** Sample chat messages in the right-hand TUM-Live chat panel */
  chatMessages: MockChatMessage[];
}

/**
 * ============================================================================
 * EDIT YOUR 3 MOCK STREAMS HERE
 * ============================================================================
 * Every card on the home page and every /watch/[id] sub-page is generated
 * directly from this array. Edit titles, lecturers, rooms, or statuses here.
 */
export const MOCK_STREAMS: MockStream[] = [
  {
    id: "deep-learning-07",
    courseCode: "IN2346",
    courseName: "Introduction to Deep Learning",
    title: "Lecture 07: Convolutional Neural Networks & Backpropagation",
    lecturer: "Prof. Dr. Matthias Nießner",
    lectureHall: "MI HS 1 (Friedrich L. Bauer)",
    semester: "2026W",
    language: "English",
    isLive: true,
    viewers: 342,
    dateLabel: "Saturday, 28/11/2026, 10:15",
    duration: "00:42:18",
    thumbnailAccent: "#3070b3",
    description:
      "In this lecture we cover spatial convolutions, pooling layers, receptive fields, and how gradients flow backward through convolutional kernels using the chain rule.",
    topics: [
      "Convolution",
      "Receptive Field",
      "Backpropagation",
      "Batch Normalization",
      "ResNet",
    ],
    chatMessages: [
      {
        id: "m1",
        author: "Lukas M.",
        role: "student",
        timestamp: "10:34",
        message: "Wait, did he say stride 2 or padding 2 on that 3x3 kernel?",
      },
      {
        id: "m2",
        author: "Elena K.",
        role: "tutor",
        timestamp: "10:35",
        message: "Stride 2 with zero-padding of 1 so the spatial dimensions halve cleanly.",
      },
      {
        id: "m3",
        author: "Aarav S.",
        role: "student",
        timestamp: "10:37",
        message: "Thanks! Also the audio is a bit echoey in MI HS 1 today.",
      },
    ],
  },
  {
    id: "operating-systems-11",
    courseCode: "IN0009",
    courseName: "Grundlagen: Betriebssysteme und Systemsoftware",
    title: "Vorlesung 11: Virtueller Speicher, Paging & TLB",
    lecturer: "Prof. Dr. Uwe Baumgarten",
    lectureHall: "MW 0001 (Gustav-Niemann-Hörsaal)",
    semester: "2026W",
    language: "German",
    isLive: true,
    viewers: 518,
    dateLabel: "Saturday, 28/11/2026, 10:00",
    duration: "00:58:04",
    thumbnailAccent: "#0065bd",
    description:
      "Einführung in die Speicherverwaltung moderner Betriebssysteme: Seitentabellen (Page Tables), Translation Lookaside Buffer (TLB), Page Faults und Ersetzungsstrategien (LRU).",
    topics: [
      "Virtueller Speicher",
      "Paging",
      "Page Table",
      "TLB",
      "Page Fault",
    ],
    chatMessages: [
      {
        id: "m4",
        author: "Sofia R.",
        role: "student",
        timestamp: "10:41",
        message: "Could someone translate what 'Seitenersetzungsstrategie' means in English?",
      },
      {
        id: "m5",
        author: "Jonas W.",
        role: "student",
        timestamp: "10:42",
        message: "Page replacement policy (like FIFO or LRU).",
      },
    ],
  },
  {
    id: "algorithms-uncertainty-04",
    courseCode: "IN2390",
    courseName: "Algorithms for Uncertainty Quantification",
    title: "Lecture 04: Polynomial Chaos Expansion & Monte Carlo",
    lecturer: "Prof. Dr. Hans-Joachim Bungartz",
    lectureHall: "Carl von Linde Hörsaal (01.02.011)",
    semester: "2026W",
    language: "German / English",
    isLive: false,
    viewers: 129,
    dateLabel: "Thursday, 26/11/2026, 14:15",
    duration: "01:26:40",
    thumbnailAccent: "#1f5a96",
    description:
      "Comparing standard Monte Carlo sampling convergence rates with spectral Polynomial Chaos Expansions (PCE) for stochastic PDEs and uncertainty propagation.",
    topics: [
      "Monte Carlo",
      "Polynomial Chaos",
      "Orthogonal Polynomials",
      "Sobol Indices",
      "Quadrature",
    ],
    chatMessages: [
      {
        id: "m6",
        author: "Mia T.",
        role: "student",
        timestamp: "14:52",
        message: "The proof at 44:10 is super important for the upcoming exercise sheet.",
      },
    ],
  },
];

export function getStreamById(id: string): MockStream | undefined {
  return MOCK_STREAMS.find((stream) => stream.id === id);
}
