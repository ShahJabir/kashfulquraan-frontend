// Sample event data for the calendar

export type EventTypeUnion = "event" | "urgent" | "warning";

export const sampleEvents = [
  // Current Month Events (September 2025)
  {
    id: "1",
    title: "নতুন বিল্ডিং উদ্বোধন",
    date: "2025-10-25",
    type: "event" as EventTypeUnion,
  },
];

export type EventType = {
  id: string;
  title: string;
  date: string;
  type: EventTypeUnion;
};
