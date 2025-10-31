import { FeatureItem, FeaturesProps } from "@/types/features";
import { Users, Megaphone } from "lucide-react";

const defaultItems: FeatureItem[] = [
  {
    icon: <Users className="h-4 w-4" />,
    label:
      "1 November Notice (সকাল দশটার মধ্যে সকল শিক্ষিকা ও স্টাফদের আগমন বাধ্যতামূলক)",
    className:
      "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  },
  {
    icon: <Megaphone className="h-4 w-4" />,
    label:
      "2 November Notice (সকাল দশটায় কমিটির সদস্যবৃন্দ সহ সকল শিক্ষক শিক্ষিকা ও কর্মকর্তা কর্মচারীদের নিয়ে মতবিনিময় সভা)",
    className:
      "bg-green-50 text-green-700 ring-1 ring-green-200 dark:bg-green-900/20 dark:text-green-200 dark:ring-green-900/40",
  },
  {
    icon: <Users className="h-4 w-4" />,
    label:
      "2 November Notice (বিকেল চারটার মধ্যে সকল শিক্ষার্থীর আগমন বাধ্যতামূলক)",
    className:
      "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  },
  //   {
  //     icon: <Users className="h-4 w-4" />,
  //     label: "1 November Notice (সকাল দশটার মধ্যে সকল শিক্ষিকা ও স্টাফদের আগমন বাধ্যতামূলক)",
  //     className:
  //       "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  //   },
  //   {
  //     icon: <Users className="h-4 w-4" />,
  //     label: "2 November Notice (সকাল দশটায় কমিটির সদস্যবৃন্দ সহ সকল শিক্ষক শিক্ষিকা ও কর্মকর্তা কর্মচারীদের নিয়ে মতবিনিময় সভা)",
  //     className:
  //       "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  //   },
  //   {
  //     icon: <Users className="h-4 w-4" />,
  //     label: "2 November Notice (বিকেল চারটার মধ্যে সকল শিক্ষার্থীর আগমন বাধ্যতামূলক)",
  //     className:
  //       "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  //   },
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
            {/* Ensure the scrolling track has intrinsic width equal to its contents
                so translateX(-50%) matches the duplicated content width. */}
            <div
              className="flex gap-3 infinite-scroll w-max"
              // slower default scroll speed; can be adjusted or made a prop
              style={{ ["--scroll-duration" as any]: "40s" }}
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
