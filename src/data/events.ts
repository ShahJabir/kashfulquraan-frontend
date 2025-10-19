// Sample event data for the calendar
export const sampleEvents = [
  // Current Month Events (September 2025)
  {
    id: "1",
    title: "নতুন বিল্ডিং উদ্বোধন",
    date: "2025-10-25",
    type: "event" as const,
  },
];

export type EventType = (typeof sampleEvents)[0];
