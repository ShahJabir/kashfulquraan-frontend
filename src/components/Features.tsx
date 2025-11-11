import { FeatureItem, FeaturesProps } from "@/types/features";
import { Users, Megaphone } from "lucide-react";

const defaultItems: FeatureItem[] = [
     {
    icon: <Users className="h-4 w-4" />,
    label:
      "৩০ নভেম্বরের নোটিশ (সকল শিক্ষার্থীর পরিক্ষার ফী জমা দেওয়ার শেষ তারিখ)",
    className:
      "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  },
  {
    icon: <Users className="h-4 w-4" />,
    label:
      "১০ ডিসেম্বরের নোটিশ (মক্তব ও হেফজের বার্ষিক পরিক্ষা)",
    className:
      "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  },
  {
    icon: <Megaphone className="h-4 w-4" />,
    label:
      "১৫ ডিসেম্বরের নোটিশ (জেনারেল বিভাগের বার্ষিক পরিক্ষা)",
    className:
      "bg-green-50 text-red-700 ring-1 ring-green-200 dark:bg-green-900/20 dark:text-green-200 dark:ring-green-900/40",
  },
  {
    icon: <Users className="h-4 w-4" />,
    label:
      "২৫ ডিসেম্বরের নোটিশ (হিফজুল কুরআন অ্যাওয়ার্ড অনুষ্ঠান)",
    className:
      "bg-red-50 text-green-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  },
  {
    icon: <Users className="h-4 w-4" />,
    label:
      "২৬ ডিসেম্বরের থেকে ২ জানুয়ারী নোটিশ (শীতকালীন ছুটির ঘোষণা)",
    className:
      "bg-red-50 text-green-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  },
];

export default function Features({ items = defaultItems }: FeaturesProps) {
  // Duplicate items for infinite loop effect
  const duplicatedItems = [...items, ...items];

  return (
    <section className="mx-auto w-full max-w-6xl px-3 pb-10">
      <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Left horn icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-700 ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700 mx-auto sm:mx-0">
            <Megaphone className="h-5 w-5" />
          </div>

          {/* Pills container with infinite carousel */}
          <div className="w-full overflow-hidden">
            <div
              className="flex gap-3 infinite-scroll w-max"
              // slower default scroll speed; can be adjusted or made a prop
              style={{ ["--scroll-duration" as string]: "40s" } }
            >
              {duplicatedItems.map((p, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm whitespace-nowrap flex-shrink-0 ${p.className}`}
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/70 ring-1 ring-black/5 dark:bg-white/10 shrink-0">
                    {p.icon}
                  </span>
                  <span className="leading-none">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
