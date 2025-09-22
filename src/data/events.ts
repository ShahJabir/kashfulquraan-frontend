// Sample event data for the calendar
export const sampleEvents = [
  // Current Month Events (September 2025)
  {
    id: "1",
    title: "ফাযিল (পাশ) ১ম-২য় এ নয়-এপ্রিল করছে পরীক্ষা ২০২৪",
    date: "2025-09-20",
    type: "urgent" as const,
  },
  {
    id: "2",
    title: "নামাযের আযানের (নোটিশ) জন্য ভর্তি পরীক্ষা",
    date: "2025-09-22",
    type: "warning" as const,
  },
  {
    id: "3",
    title: "আমিন ভর্তি সংক্রান্ত জরুরী নোটিশ",
    date: "2025-09-24",
    type: "urgent" as const,
  },
  {
    id: "4",
    title: "বার্ষিক ক্রীড়া প্রতিযোগিতা",
    date: "2025-09-25",
    type: "event" as const,
  },
  {
    id: "5",
    title: "ছুটির দিন পরিবর্তন সংক্রান্ত নোটিশ",
    date: "2025-09-26",
    type: "warning" as const,
  },
  {
    id: "6",
    title: "জরুরী অভিভাবক সভা",
    date: "2025-09-28",
    type: "urgent" as const,
  },
  {
    id: "7",
    title: "সাংস্কৃতিক অনুষ্ঠান",
    date: "2025-09-29",
    type: "event" as const,
  },
  {
    id: "8",
    title: "লাইব্রেরি বন্ধ থাকবে",
    date: "2025-09-30",
    type: "warning" as const,
  },

  // Next Month Events (October 2025)
  {
    id: "9",
    title: "আমিন ভর্তি জন্য কর্মসূচি",
    date: "2025-10-02",
    type: "event" as const,
  },
  {
    id: "10",
    title: "সমুদ্রিক সিলেবাস",
    date: "2025-10-05",
    type: "event" as const,
  },
  {
    id: "11",
    title: "নৌযান পরীক্ষার কার্যক্রম বন্ধ ঘোষণা",
    date: "2025-10-08",
    type: "urgent" as const,
  },
  {
    id: "12",
    title: "পূর্ব আলোচনা সভা",
    date: "2025-10-12",
    type: "event" as const,
  },
  {
    id: "13",
    title: "বার্ষিক পরীক্ষার প্রস্তুতি সভা",
    date: "2025-10-15",
    type: "warning" as const,
  },
  {
    id: "14",
    title: "শিক্ষক প্রশিক্ষণ কর্মসূচি",
    date: "2025-10-18",
    type: "event" as const,
  },
  {
    id: "15",
    title: "ছাত্র সভা",
    date: "2025-10-22",
    type: "event" as const,
  },
  {
    id: "16",
    title: "জরুরী ফি জমা দেওয়ার শেষ তারিখ",
    date: "2025-10-25",
    type: "urgent" as const,
  },
  {
    id: "17",
    title: "মাসিক পরীক্ষার রুটিন প্রকাশ",
    date: "2025-10-28",
    type: "warning" as const,
  },

  // Additional Events for Better Testing
  {
    id: "18",
    title: "হাদিস প্রতিযোগিতা",
    date: "2025-11-05",
    type: "event" as const,
  },
  {
    id: "19",
    title: "ফি বৃদ্ধি সংক্রান্ত জরুরী নোটিশ",
    date: "2025-11-10",
    type: "urgent" as const,
  },
  {
    id: "20",
    title: "শীতকালীন ছুটির সময়সূচি",
    date: "2025-11-15",
    type: "warning" as const,
  },
  {
    id: "21",
    title: "দারুল হাদিস বিভাগের সভা",
    date: "2025-11-20",
    type: "event" as const,
  },
  {
    id: "22",
    title: "জরুরী ক্লাস বন্ধ",
    date: "2025-11-22",
    type: "urgent" as const,
  },
  {
    id: "23",
    title: "পাঠাগার সপ্তাহ",
    date: "2025-11-25",
    type: "event" as const,
  },
  {
    id: "24",
    title: "বেতন বিলম্ব সংক্রান্ত নোটিশ",
    date: "2025-11-28",
    type: "warning" as const,
  },

  // December Events
  {
    id: "25",
    title: "বার্ষিক সভা",
    date: "2025-12-05",
    type: "event" as const,
  },
  {
    id: "26",
    title: "চূড়ান্ত পরীক্ষার ফি জমা",
    date: "2025-12-10",
    type: "urgent" as const,
  },
  {
    id: "27",
    title: "শীতকালীন ইউনিফর্ম বিতরণ",
    date: "2025-12-15",
    type: "warning" as const,
  },
  {
    id: "28",
    title: "বার্ষিক পুরস্কার বিতরণী",
    date: "2025-12-20",
    type: "event" as const,
  },
];

export type EventType = (typeof sampleEvents)[0];
