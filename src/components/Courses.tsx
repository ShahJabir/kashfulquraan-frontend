'use client';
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
    isAdmissionOpen: false,
    description: "মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&cop=center",
    slug: "hifz",
  },
  {
    id: "2",
    title: "নূরাণী মক্তব বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "উচ্চ মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=600&fit=crop&crop=center",
    slug: "hifz/nurani",
  },
  {
    id: "3",
    title: "নাজরানা বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: true,
    description: "স্নাতক স্তরের ইসলামী শিক্ষা কোর্স",
    image:
      "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=500&h=600&fit=crop&crop=center",
    slug: "hifz/nazrana",
  },
  {
    id: "4",
    title: "শুনানি বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "উচ্চ মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
    image:
      "https://images.unsplash.com/photo-1585009146921-ad1da11d15c4?w=500&h=600&fit=crop&crop=center",
    slug: "hifz/shunani",
  },
  {
    id: "5",
    title: "কিতাব বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "পবিত্র কুরআন হিফজ কোর্স",
    image:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=500&h=600&fit=crop&crop=center",
    slug: "kitab",
  },
  {
    id: "6",
    title: "সাংস্কৃতিক বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "প্রাথমিক স্তরের ইসলামী শিক্ষা কোর্স",
    image:
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=500&h=600&fit=crop&crop=center",
    slug: "sangskritik",
  },
];

export default function Courses() {
  const router = useRouter();

  const handleCourseClick = (courseSlug: string) => {
    router.push(`/division/${courseSlug}`);
  };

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {coursesData.map((course, index) => (
            <div key={course.id} className="relative group cursor-pointer">
              {/* Circular Arrow Button - Position alternates based on rotation */}
              <button
                className='absolute right-4 z-20 w-18 h-18 bg-white/90 backdrop-blur-sm border border-[#62ad25]/20 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#69d35b] hover:text-white hover:scale-130 shadow-lg group/btn'
                onClick={() => handleCourseClick(course.slug)}
              >
                <ArrowUpRight className="w-15 h-15 text-[#69d35b] group-hover/btn:text-white transition-colors duration-300" />
              </button>

              {/* MaskedDiv with Course Image */}
              <div className="relative overflow-hidden">
                <MaskedDiv
                  maskType="type-1"
                  className='transition-all duration-500'
                  backgroundColor="linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(244, 208, 63, 0.1))"
                  size={1}
                >
                  <Image
                    src={"/placeholder.jpg"}
                    height={300}
                    width={300}
                    alt={course.title}
                    className='w-full h-full object-cover transition-all duration-500 group-hover:brightness-110'
                  />
                </MaskedDiv>
              </div>

              {/* Course Content */}
              <div className='absolute bottom-4 z-10'>
                <div className="p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-bold text-green-400 mb-2 line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Admission Status & Action */}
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
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
