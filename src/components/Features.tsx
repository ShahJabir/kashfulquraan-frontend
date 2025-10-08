import { BadgeCheck, BookOpen, GraduationCap, Users, Megaphone } from "lucide-react"

type FeatureItem = {
  label: string
  className: string
  icon?: React.ReactNode
}

interface FeaturesProps {
  items?: FeatureItem[]
}

const defaultItems: FeatureItem[] = [
  {
    icon: <BookOpen className="h-4 w-4" />,
    label: "আমি ভর্তির জন্য প্রস্তুত",
    className:
      "bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-200 dark:ring-rose-900/40",
  },
  {
    icon: <BadgeCheck className="h-4 w-4" />,
    label: "আমি ভর্তির জন্য প্রস্তুত",
    className:
      "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-200 dark:ring-amber-900/40",
  },
  {
    icon: <GraduationCap className="h-4 w-4" />,
    label: "আমি ভর্তির জন্য প্রস্তুত",
    className:
      "bg-green-50 text-green-800 ring-1 ring-green-200 dark:bg-green-900/20 dark:text-green-200 dark:ring-green-900/40",
  },
  {
    icon: <Users className="h-4 w-4" />,
    label: "আমি ভর্তির জন্য প্রস্তুত",
    className:
      "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-200 dark:ring-red-900/40",
  },
]

export default function Features({ items = defaultItems }: FeaturesProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-10">
      <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Left horn icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-700 ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700 mx-auto sm:mx-0">
            <Megaphone className="h-5 w-5" />
          </div>

          {/* Pills container */}
          <div className="w-full grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p, i) => (
              <div
                key={i}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${p.className}`}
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
    </section>
  )
}