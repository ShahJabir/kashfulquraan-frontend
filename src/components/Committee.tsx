"use client";

import { CommitteeCard } from "./cards/CommitteeCard";
import { CommitteeMember } from "@/types/committee";

const committeeMembers: CommitteeMember[] = [
  {
    id: "1",
    name: "মোঃ ইমন ও নূর নোমান",
    role: "বিষয়: গণিত",
    department: "অভিজ্ঞতা: ৭ বছর",
    experience: "৭ বছর",
    photo: "/placeholder.svg",
  },
  {
    id: "2",
    name: "আবদুর রহমান ভূইয়া",
    role: "বিষয়: ইংরেজি",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/placeholder.svg",
  },
  {
    id: "3",
    name: "কাজী হাফিজ",
    role: "বিষয়: বাংলা",
    department: "অভিজ্ঞতা: ২০ বছর",
    experience: "২০ বছর",
    photo: "/committee-member-3.jpg",
  },
  {
    id: "4",
    name: "আবদুল আহাদিন",
    role: "বিষয়: মানবিক বিভাগ",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/committee-member-4.jpg",
  },
];

export default function Committee() {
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
            <h2 className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#8b6914] to-[#d4af37] bg-clip-text text-transparent">
              শিক্ষক মন্ডলী
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full mx-auto w-20"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
            আমাদের অভিজ্ঞ ও দক্ষ শিক্ষকমন্ডলীর সাথে পরিচিত হন
          </p>
        </div>

        {/* Committee Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {committeeMembers.map((member) => (
            <CommitteeCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
