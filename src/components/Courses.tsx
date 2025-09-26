

import { Course } from "@/types/courses";
import { InteractiveCard } from "./cards/interactiveCard";


const coursesData: Course[] = [
  {
    id: "1",
    title: "হিফয বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
  },
  {
    id: "2",
    title: "নূরাণী মক্তব বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "উচ্চ মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
  },
  {
    id: "3",
    title: "নাজরানা বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: true,
    description: "স্নাতক স্তরের ইসলামী শিক্ষা কোর্স",
  },
  {
    id: "4",
    title: "শুনানি বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "উচ্চ মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
  },
  {
    id: "5",
    title: "কিতাব বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "পবিত্র কুরআন হিফজ কোর্স",
  },
  {
    id: "6",
    title: "সাংস্কৃতিক বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "প্রাথমিক স্তরের ইসলামী শিক্ষা কোর্স",
  },
];


export default function Courses() {
  return (
    <section className="py-16 px-6 md:px-16 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(244, 208, 63, 0.1) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <h2 className="text-2xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
              বিভাগ
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-20"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
            আমাদের প্রতিষ্ঠানে বিভিন্ন স্তরের ইসলামী শিক্ষার কোর্স সমূহ
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course) => (
            <InteractiveCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
