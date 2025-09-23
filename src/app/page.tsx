import Features from "@/components/Features";
import Hero from "@/components/Hero";
import MessageSection from "@/components/MessageSection";
import Calendar from "@/components/Calendar";
import Courses from "@/components/Courses";
import Committee from "@/components/Committee";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <MessageSection />
      <Courses />
      <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Committe
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            আমাদের অভিজ্ঞ ও দক্ষ শিক্ষক মণ্ডলী যারা আপনাদের সেবায় নিয়োজিত
          </p>
        </div>
      <Committee />
      <Calendar />
    </>
  );
}
