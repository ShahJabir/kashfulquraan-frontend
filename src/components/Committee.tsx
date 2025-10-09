import { CommitteeCard } from "./cards/CommitteeCard";
import { CommitteeMember } from "@/types/committee";
import { ChevronLeft, ChevronRight } from "lucide-react";

const committeeMembers: CommitteeMember[] = [
  {
    id: "1",
    name: "মোঃ ইমন ও নূর নোমান",
    role: "বিষয়: গণিত",
    department: "অভিজ্ঞতা: ৭ বছর",
    experience: "৭ বছর",
    photo: "/male-placeholder.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01712345678", email: "abdul@example.com" }
  },
  {
    id: "2",
    name: "আবদুর রহমান ভূইয়া",
    role: "বিষয়: ইংরেজি",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/male-placeholder.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01712345678", email: "abdul@example.com" }
  },
  {
    id: "3",
    name: "কাজী হাফিজ",
    role: "বিষয়: বাংলা",
    department: "অভিজ্ঞতা: ২০ বছর",
    experience: "২০ বছর",
    photo: "/male-placeholder.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01712345678", email: "abdul@example.com" }
  },
  {
    id: "4",
    name: "আবদুল আহাদিন",
    role: "বিষয়: মানবিক বিভাগ",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/male-placeholder.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01712345678", email: "abdul@example.com" }
  },
  {
    id: "5",
    name: "আবদুল আহাদিন",
    role: "বিষয়: মানবিক বিভাগ",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/male-placeholder.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01712345678", email: "abdul@example.com" }
  },
];

export default function Committee() {
  return (
    <section className="py-6 px-6 md:px-16 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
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

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Mobile Carousel with CSS Scroll Snap */}
        <div className="md:hidden">
          <div className="relative">
            {/* Carousel Container */}
            <div 
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {committeeMembers.map((member) => (
                <div key={member.id} className="min-w-full snap-center flex-shrink-0">
                  <CommitteeCard member={member} />
                </div>
              ))}
            </div>
            
            {/* Static Arrow Indicators */}
            <div className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-full p-2">
                <ChevronLeft className="w-2 h-2 text-gray-600" />
              </div>
            </div>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-full p-2">
                <ChevronRight className="w-2 h-2 text-gray-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:block space-y-8">
          {/* First Row - 3 cards */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
            {committeeMembers.slice(0, 3).map((member) => (
              <CommitteeCard key={member.id} member={member} />
            ))}
          </div>
          
          {/* Second Row - 2 cards */}
          <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto">
            {committeeMembers.slice(3, 5).map((member) => (
              <CommitteeCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}