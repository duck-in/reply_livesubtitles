export interface MockStream {
  id: string;
  courseCode: string;
  courseName: string;
  title: string;
  lecturer: string;
  lectureHall: string;
  semester: string;
  dateLabel: string;
  duration: string;
  thumbnailAccent: string;
}

export const MOCK_STREAMS: MockStream[] = [
  {
    id: "gad",
    courseCode: "IN0007",
    courseName: "Grundlagen: Algorithmen und Datenstrukturen",
    title: "Lecture: May 11, 2022",
    lecturer: "PD. Tobias Lasser",
    lectureHall: "MW2001",
    semester: "2022S",
    dateLabel: "Wed, 11 May 2022, 13:15",
    duration: "00:38:29",
    thumbnailAccent: "#43b0f1",
  },
];

export function getStreamById(id: string): MockStream | undefined {
  return MOCK_STREAMS.find((stream) => stream.id === id);
}
