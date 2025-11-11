// Sample event data for the calendar

export type EventTypeUnion = "event" | "urgent" | "warning";

export const sampleEvents = [
  {
    id: "1",
    title: "সকল শিক্ষার্থীর পরিক্ষার ফী জমা দেওয়ার শেষ তারিখ",
    date: "2025-11-30",
    type: "warning" as EventTypeUnion,
  },
  {
    id: "2",
    title: "মক্তব ও হেফজের বার্ষিক পরিক্ষা",
    date: "2025-12-10",
    type: "urgent" as EventTypeUnion,
  },
  {
    id: "3",
    title: "জেনারেল বিভাগের বার্ষিক পরিক্ষা",
    date: "2025-12-15",
    type: "urgent" as EventTypeUnion,
  },
  {
    id: "4",
    title: "হিফজুল কুরআন অ্যাওয়ার্ড অনুষ্ঠান",
    date: "2025-12-25",
    type: "event" as EventTypeUnion,
  },
  {
    id: "5",
    title: "শীতকালীন ছুটির ঘোষণা",
    date: "2025-12-26",
    type: "event" as EventTypeUnion,
  },
  {
    id: "6",
    title: "শীতকালীন ছুটি সমাপ্তি",
    date: "2026-01-02",
    type: "event" as EventTypeUnion,
  },
];

export type EventType = {
  id: string;
  title: string;
  date: string;
  type: EventTypeUnion;
};
