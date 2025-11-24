import { Users, Megaphone } from "lucide-react";

// Sample event data for the calendar

export type EventTypeUnion = "event" | "urgent" | "warning";

export interface EventType {
  id: string;
  title: string;
  date: string;
  type: EventTypeUnion;
  showInFeatures: boolean;
  icon?: React.ReactNode;
  label?: string;
  description?: string;
  pdfUrl?: string;
}

export const sampleEvents: EventType[] = [
  {
    id: "1",
    title:
      "৩০ নভেম্বরের নোটিশ (সকল শিক্ষার্থীর পরিক্ষার ফী জমা দেওয়ার শেষ তারিখ)",
    date: "2025-11-30",
    type: "urgent",
    showInFeatures: true,
    icon: <Users className="h-4 w-4" />,
    label:
      "৩০ নভেম্বরের নোটিশ (সকল শিক্ষার্থীর পরিক্ষার ফী জমা দেওয়ার শেষ তারিখ)",
    description:
      "সকল শিক্ষার্থীকে জানানো যাচ্ছে যে, আসন্ন বার্ষিক পরীক্ষার ফী ৩০ নভেম্বরের মধ্যে জমা দিতে হবে। নির্ধারিত সময়ের পরে জমা দিলে জরিমানা প্রযোজ্য হবে।",
    pdfUrl: "https://drive.google.com/file/d/1O8bw7Wmg59lQKxk6Z2BYT9rCZ65kukua/view?usp=sharing",
  },
  {
    id: "2",
    title: "১০ ডিসেম্বরের নোটিশ (মক্তব ও হেফজের বার্ষিক পরিক্ষা)",
    date: "2025-12-10",
    type: "urgent",
    showInFeatures: true,
    icon: <Users className="h-4 w-4" />,
    label: "১০ ডিসেম্বরের নোটিশ (মক্তব ও হেফজের বার্ষিক পরিক্ষা)",
    description:
      "মক্তব ও হিফজ বিভাগের বার্ষিক পরীক্ষা ১০ ডিসেম্বর থেকে শুরু হবে। সকল শিক্ষার্থীকে সময়মত উপস্থিত থাকার জন্য অনুরোধ করা হচ্ছে।",
    pdfUrl: "https://drive.google.com/file/d/1O8bw7Wmg59lQKxk6Z2BYT9rCZ65kukua/view?usp=sharing",
  },
  {
    id: "3",
    title: "১৫ ডিসেম্বরের নোটিশ (জেনারেল বিভাগের বার্ষিক পরিক্ষা)",
    date: "2025-12-15",
    type: "warning",
    showInFeatures: true,
    icon: <Megaphone className="h-4 w-4" />,
    label: "১৫ ডিসেম্বরের নোটিশ (জেনারেল বিভাগের বার্ষিক পরিক্ষা)",
    description:
      "জেনারেল শিক্ষা বিভাগের বার্ষিক পরীক্ষা ১৫ ডিসেম্বর থেকে অনুষ্ঠিত হবে। পরীক্ষার রুটিন মাদরাসার নোটিশ বোর্ডে টাঙানো হয়েছে।",
    pdfUrl: "https://drive.google.com/file/d/1O8bw7Wmg59lQKxk6Z2BYT9rCZ65kukua/view?usp=sharing",
  },
  {
    id: "4",
    title: "২৫ ডিসেম্বরের নোটিশ (হিফজুল কুরআন অ্যাওয়ার্ড অনুষ্ঠান)",
    date: "2025-12-25",
    type: "event",
    showInFeatures: true,
    icon: <Users className="h-4 w-4" />,
    label: "২৫ ডিসেম্বরের নোটিশ (হিফজুল কুরআন অ্যাওয়ার্ড অনুষ্ঠান)",
    description:
      "এ বছর যারা হিফজুল কুরআন সম্পন্ন করেছেন তাদের জন্য বিশেষ পুরস্কার বিতরণী অনুষ্ঠান ২৫ ডিসেম্বর অনুষ্ঠিত হবে। সকল অভিভাবকদের উপস্থিত থাকার জন্য বিশেষভাবে অনুরোধ করা হচ্ছে।",
    pdfUrl: "https://drive.google.com/file/d/1O8bw7Wmg59lQKxk6Z2BYT9rCZ65kukua/view?usp=sharing",
  },
  {
    id: "5",
    title: "২৬ ডিসেম্বরের থেকে ২ জানুয়ারী নোটিশ (শীতকালীন ছুটির ঘোষণা)",
    date: "2025-12-26",
    type: "event",
    showInFeatures: false,
    icon: <Users className="h-4 w-4" />,
    label: "২৬ ডিসেম্বরের থেকে ২ জানুয়ারী নোটিশ (শীতকালীন ছুটির ঘোষণা)",
    description:
      "শীতকালীন ছুটি ২৬ ডিসেম্বর থেকে ২ জানুয়ারি পর্যন্ত। ৩ জানুয়ারি থেকে পুনরায় নিয়মিত ক্লাস শুরু হবে। সকলকে নিরাপদ ও আনন্দময় ছুটি কাটানোর শুভেচ্ছা।",
    pdfUrl: "https://drive.google.com/file/d/1O8bw7Wmg59lQKxk6Z2BYT9rCZ65kukua/view?usp=sharing",
  },
];
