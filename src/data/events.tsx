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
}

export const sampleEvents: EventType[] = [
  {
    id: "1",
    title: "৩০ নভেম্বরের নোটিশ (সকল শিক্ষার্থীর পরিক্ষার ফী জমা দেওয়ার শেষ তারিখ)",
    date: "2025-11-30",
    type: "urgent",
    showInFeatures: true,
    icon: <Users className="h-4 w-4" />,
    label: "৩০ নভেম্বরের নোটিশ (সকল শিক্ষার্থীর পরিক্ষার ফী জমা দেওয়ার শেষ তারিখ)",
  },
  {
    id: "2",
    title: "১০ ডিসেম্বরের নোটিশ (মক্তব ও হেফজের বার্ষিক পরিক্ষা)",
    date: "2025-12-10",
    type: "urgent",
    showInFeatures: true,
    icon: <Users className="h-4 w-4" />,
    label: "১০ ডিসেম্বরের নোটিশ (মক্তব ও হেফজের বার্ষিক পরিক্ষা)",
  },
  {
    id: "3",
    title: "১৫ ডিসেম্বরের নোটিশ (জেনারেল বিভাগের বার্ষিক পরিক্ষা)",
    date: "2025-12-15",
    type: "warning",
    showInFeatures: true,
    icon: <Megaphone className="h-4 w-4" />,
    label: "১৫ ডিসেম্বরের নোটিশ (জেনারেল বিভাগের বার্ষিক পরিক্ষা)",
  },
  {
    id: "4",
    title: "২৫ ডিসেম্বরের নোটিশ (হিফজুল কুরআন অ্যাওয়ার্ড অনুষ্ঠান)",
    date: "2025-12-25",
    type: "event",
    showInFeatures: true,
    icon: <Users className="h-4 w-4" />,
    label: "২৫ ডিসেম্বরের নোটিশ (হিফজুল কুরআন অ্যাওয়ার্ড অনুষ্ঠান)",
  },
  {
    id: "5",
    title: "২৬ ডিসেম্বরের থেকে ২ জানুয়ারী নোটিশ (শীতকালীন ছুটির ঘোষণা)",
    date: "2025-12-26",
    type: "event",
    showInFeatures: false,
    icon: <Users className="h-4 w-4" />,
    label: "২৬ ডিসেম্বরের থেকে ২ জানুয়ারী নোটিশ (শীতকালীন ছুটির ঘোষণা)",
  },
];
