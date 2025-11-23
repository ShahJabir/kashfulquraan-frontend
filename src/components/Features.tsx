import { Megaphone } from "lucide-react";
import { EventType, sampleEvents } from "@/data/events";

interface FeaturesProps {
  events?: EventType[];
}

const getEventClassName = (type: string) => {
  switch (type) {
    case "urgent":
      return "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40";
    case "warning":
      return "bg-orange-50 text-orange-700 ring-1 ring-orange-200 dark:bg-orange-900/20 dark:text-orange-200 dark:ring-orange-900/40";
    case "event":
      return "bg-green-50 text-green-700 ring-1 ring-green-200 dark:bg-green-900/20 dark:text-green-200 dark:ring-green-900/40";
    default:
      return "bg-gray-50 text-gray-700 ring-1 ring-gray-200 dark:bg-gray-900/20 dark:text-gray-200 dark:ring-gray-900/40";
  }
};

export default function Features({ events = sampleEvents }: FeaturesProps) {
  // Filter events where showInFeatures is true
  const items = events.filter((event) => event.showInFeatures);

  // Duplicate items for infinite loop effect
  const duplicatedItems = [...items, ...items];

  return (
    <section className="mx-auto w-full max-w-6xl px-3 pb-10">
      <div className="rounded-2xl bg-white dark:bg-gray-800 p-4 sm:p-6 shadow-sm">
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
              style={{ ["--scroll-duration" as string]: "40s" }}
            >
              {duplicatedItems.map((event, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm whitespace-nowrap flex-shrink-0 ${getEventClassName(
                    event.type
                  )}`}
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/70 ring-1 ring-black/5 dark:bg-white/10 shrink-0">
                    {event.icon}
                  </span>
                  <span className="leading-none">{event.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
