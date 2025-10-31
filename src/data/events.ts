// Sample event data for the calendar

export type EventTypeUnion = "event" | "urgent" | "warning";

export const sampleEvents = [
  {
    id: "1",
    title: "নতুন বিল্ডিং উদ্বোধন",
    date: "2025-10-25",
    type: "event" as EventTypeUnion,
  },
  {
    id: "2",
    title: "সকল শিক্ষিকা ও স্টাফদের আগমন বাধ্যতামূলক",
    date: "2025-11-01",
    type: "urgent" as EventTypeUnion,
  },
  {
    id: "3",
    title: "বিকেল চারটার মধ্যে সকল শিক্ষার্থী আগমন বাধ্যতামূলক",
    date: "2025-11-02",
    type: "urgent" as EventTypeUnion,
  },
  {
    id: "4",
    title: "সকাল দশটার সময় কমিটির সদস্যবৃন্দ সহ সকল শিক্ষক শিক্ষিকা ও কর্মকর্তা কর্মচারীদের নিয়ে নতুন ভবনের কার্যক্রম বিষয়ক মতবিনিময় সভা অনুষ্ঠিত",
    date: "2025-11-02",
    type: "urgent" as EventTypeUnion,
  },
];

export type EventType = {
  id: string;
  title: string;
  date: string;
  type: EventTypeUnion;
};
