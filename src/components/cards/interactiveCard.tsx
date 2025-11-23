// Interactive Card Component with Glowing Effects
"use client";
import { Course } from "@/types/courses";
import { GraduationCap } from "lucide-react";
import { useState, useRef, MouseEvent } from "react";

interface InteractiveCardProps {
  course: Course;
}

export function InteractiveCard({ course }: InteractiveCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative group cursor-pointer"
      style={{
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        transition: "transform 0.3s ease-out",
      }}
    >
      {/* Glowing Background Effect */}
      <div
        className="absolute -inset-0.5 bg-gradient-to-r from-[#d4af37] via-[#f4d03f] to-[#d4af37] rounded-2xl blur-sm opacity-0 group-hover:opacity-75 transition-opacity duration-500"
        style={{
          background: isHovered
            ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.8) 0%, rgba(244, 208, 63, 0.6) 25%, rgba(212, 175, 55, 0.4) 50%, transparent 70%)`
            : undefined,
        }}
      />

      {/* Card Content */}
      <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 overflow-hidden border border-gray-100 dark:border-gray-700">
        {/* Mouse Tracking Light Effect */}
        <div
          className="absolute pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 120px at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.15) 0%, transparent 70%)`,
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
          }}
        />

        {/* Subtle Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "20px 20px",
            }}
          />
        </div>

        {/* Admission Status Badge */}
        {/* {course.isAdmissionOpen && (
          <div className="absolute top-4 right-4 z-10">
            <div className="bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Admission Open!
            </div>
          </div>
        )} */}

        {/* Course Icon with Glow */}
        <div className="relative mb-6 z-10">
          <div className="w-16 h-16 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
            <div className="absolute inset-0  rounded-full blur opacity-0 group-hover:opacity-50 transition-opacity duration-300 scale-110" />
            <GraduationCap className="w-8 h-8 text-white relative z-10" />
          </div>
        </div>

        {/* Course Title */}
        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 font-serif relative z-10 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors duration-300">
          {course.title}
        </h3>

        {/* Course Categories */}
        <div className="flex flex-wrap gap-2 mb-6 relative z-10">
          {course.categories.map((category, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gradient-to-r from-[#d4af37]/10 to-[#f4d03f]/10 dark:from-[#d4af37]/20 dark:to-[#f4d03f]/20 text-green-500 dark:text-green-400 text-sm font-medium rounded-full border border-[#d4af37]/20 dark:border-[#d4af37]/30 group-hover:border-[#d4af37]/40 transition-colors duration-300"
            >
              {category}
            </span>
          ))}
        </div>

        {/* Course Description */}
        {course.description && (
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 leading-relaxed relative z-10">
            {course.description}
          </p>
        )}

        {/* Action Button with Enhanced Styling */}
        {/* <div className="mt-auto relative z-10">
          {course.isAdmissionOpen ? (
            <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-medium py-3 px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105">
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button className="w-full border text-[#148b1a] hover:bg-gradient-to-r hover:from-[#62ad25] hover:to-[#15b300] hover:text-white font-medium py-3 px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105">
              Learn More
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div> */}
      </div>
    </div>
  );
}
