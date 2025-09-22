"use client";

import { GraduationCap, ArrowRight } from "lucide-react";

interface Course {
  id: string;
  title: string;
  categories: string[];
  isAdmissionOpen: boolean;
  description?: string;
}

const coursesData: Course[] = [
  {
    id: "1",
    title: "দাখিল",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
  },
  {
    id: "2",
    title: "আলিম",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "উচ্চ মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
  },
  {
    id: "3",
    title: "কামিল",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: true,
    description: "স্নাতক স্তরের ইসলামী শিক্ষা কোর্স",
  },
  {
    id: "4",
    title: "আলিম",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "উচ্চ মাধ্যমিক স্তরের ইসলামী শিক্ষা কোর্স",
  },
  {
    id: "5",
    title: "হিফজুল বিভাগ",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "পবিত্র কুরআন হিফজ কোর্স",
  },
  {
    id: "6",
    title: "ইবতেদায়ী",
    categories: ["Science", "Arts", "Commerce"],
    isAdmissionOpen: false,
    description: "প্রাথমিক স্তরের ইসলামী শিক্ষা কোর্স",
  },
];

export default function Courses() {
  return (
    <section className="py-16 px-6 md:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Cources
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            আমাদের প্রতিষ্ঠানে বিভিন্ন স্তরের ইসলামী শিক্ষার কোর্স সমূহ
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coursesData.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 relative overflow-hidden"
            >
              {/* Admission Status Badge */}
              {course.isAdmissionOpen && (
                <div className="absolute top-4 right-4">
                  <div className="bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Admission Going On!
                  </div>
                </div>
              )}

              {/* Course Icon */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-orange-600" />
                </div>
              </div>

              {/* Course Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-serif">
                {course.title}
              </h3>

              {/* Course Categories */}
              <div className="flex flex-wrap gap-2 mb-6">
                {course.categories.map((category, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-medium rounded-full"
                  >
                    {category}
                  </span>
                ))}
              </div>

              {/* Course Description */}
              {course.description && (
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {course.description}
                </p>
              )}

              {/* Action Button */}
              <div className="mt-auto">
                {course.isAdmissionOpen ? (
                  <button className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-full transition-colors duration-300 flex items-center justify-center gap-2">
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button className="w-full border border-green-500 text-green-500 hover:bg-green-50 font-medium py-3 px-6 rounded-full transition-colors duration-300 flex items-center justify-center gap-2">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
