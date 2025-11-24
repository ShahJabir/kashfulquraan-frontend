"use client";
import { Course } from "@/types/courses";
import MaskedDiv from "./ui/masked-div";
import { ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const coursesData: Course[] = [
  {
    id: "1",
    title: "হিফয বিভাগ",
    categories: ["Science", "Arts", "Commerce"],

    description: "আল-কুরআন হিফয কোর্স",
    image: "/placeholder.jpg",
    slug: "hifz",
  },
  {
    id: "2",
    title: "নূরাণী মক্তব বিভাগ",
    categories: ["Science", "Arts", "Commerce"],

    description: "কায়েদা, তাজবিদ ও আরবি শিক্ষা কোর্স",
    image: "/placeholder.jpg",
    slug: "hifz/nurani",
  },
  {
    id: "3",
    title: "নাজরানা বিভাগ",
    categories: ["Science", "Arts", "Commerce"],

    description: "সমস্ত কুরআন দেখে দেখে বিশুদ্ধ তেলাওয়াত কোর্স",
    image: "/placeholder.jpg",
    slug: "hifz/nazrana",
  },
  {
    id: "4",
    title: "শুনানি বিভাগ",
    categories: ["Science", "Arts", "Commerce"],

    description: "হাফেযে কুরআনদের রিভিশন কোর্স",
    image: "/placeholder.jpg",
    slug: "hifz/shunani",
  },
  {
    id: "5",
    title: "কিতাব ও জেনারেল বিভাগ",
    categories: ["Science", "Arts", "Commerce"],

    description:
      "দ্বিতীয় শ্রেণী থেকে অষ্টম শ্রেণি পর্যন্ত আলিয়া ও কওমী সিলেবাস কোর্স",
    image: "/placeholder.jpg",
    slug: "kitab",
  },
  {
    id: "6",
    title: "সাংস্কৃতিক বিভাগ",
    categories: ["Science", "Arts", "Commerce"],

    description:
      "ক্বিরায়াত, ইসলামী সংগীত, কবিতা আবৃতি, বিতর্ক, কুইজ ও আমল আখলাক শিক্ষা কোর্স",
    image: "/placeholder.jpg",
    slug: "sangskritik",
  },
];

export default function Courses() {
  const router = useRouter();

  const handleCourseClick = (courseSlug: string) => {
    router.push(`/division/${courseSlug}`);
  };

  return (
    <section className="py-6 px-6 md:px-16 bg-gradient-to-br from-gray-50 to-gray-50 dark:from-gray-900 dark:to-gray-900 relative overflow-hidden">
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
            <h2 className="text-2xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-custom-green-light to-custom-green-dark bg-clip-text text-transparent">
              বিভাগ
            </h2>
            <div className="h-1 bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-full mx-auto w-20"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
            আমাদের প্রতিষ্ঠানে বিভিন্ন স্তরের ইসলামী শিক্ষার বিভাগসমূহ
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {coursesData.map((course) => (
            <div key={course.id} className="relative group cursor-pointer">
              {/* Circular Arrow Button - Position alternates based on rotation */}
              <button
                className="absolute right-4 z-20 w-18 h-18 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-[#62ad25]/20 dark:border-[#62ad25]/40 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#69d35b] hover:text-white hover:scale-130 shadow-lg group/btn"
                onClick={() => handleCourseClick(course.slug)}
              >
                <ArrowUpRight className="w-15 h-15 text-custom-green-light group-hover/btn:text-white transition-colors duration-300" />
              </button>

              {/* MaskedDiv with Course Image */}
              <div className="relative overflow-hidden">
                <MaskedDiv
                  maskType="type-1"
                  className="transition-all duration-500"
                  backgroundColor="linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(244, 208, 63, 0.1))"
                  size={1}
                >
                  <Image
                    src={course.image || "/placeholder.jpg"}
                    height={600}
                    width={600}
                    alt={course.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110"
                  />
                </MaskedDiv>
              </div>

              {/* Course Content */}
              <div className="absolute bottom-4 z-10">
                <div className="p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-bold text-custom-green-light dark:text-custom-green-dark mb-2 line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-700 mb-3 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Admission Status & Action
                  <div className="flex items-center justify-between">
                    <span
                      className={` px-3 py-1 rounded-full text-xs font-medium ${
                        course.isAdmissionOpen
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {course.isAdmissionOpen ? "ভর্তি চালু" : "ভর্তি বন্ধ"}
                    </span>
                  </div> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
