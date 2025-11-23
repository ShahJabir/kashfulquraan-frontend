import Features from "@/components/Features";
import Hero from "@/components/Hero";
import MessageSection from "@/components/MessageSection";
import Calendar from "@/components/Calendar";
import Courses from "@/components/Courses";
import Committee from "@/components/Committee";
import Articles from "@/components/Articles";
import { sampleEvents } from "@/data/events";

export default function Home() {
  return (
    <main
      className="min-h-screen bg-gray-50 dark:bg-gray-900"
    >
      <Hero />
      <Features events={sampleEvents} />
      <MessageSection title="চেয়ারম্যানের বাণী" />
      <Courses />
      <div className="text-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-900 pt-5">
        <div className="inline-block">
          <h2
            className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent"
          >
            কমিটির সদস্যগণ
          </h2>
          <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-20"></div>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
          আমাদের অভিজ্ঞ ও দক্ষ কমিটির সাথে পরিচিত হন
        </p>
      </div>
      <Committee />
      <Calendar events={sampleEvents} />
      <Articles />
    </main>
  );
}
