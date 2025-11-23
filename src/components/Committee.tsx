import { CommitteeCard } from "./cards/CommitteeCard";
import { CommitteeMember } from "@/types/committee";
import ScrollProgressBar from "./ScrollProgressBar";

const committeeMembers: CommitteeMember[] = [
  {
    id: "1",
    name: "ড. এইচ এম শহীদুল ইসলাম",
    role: "প্রতিষ্ঠাতা চেয়ারম্যান",
    department: "অভিজ্ঞতা: ৭ বছর",
    experience: "৭ বছর",
    photo: "/chairman.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01712502223", email: "" },
  },
  {
    id: "2",
    name: "আবদুল ওয়াহাব",
    role: "সদস্য",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/abdul_ohab.png",
    designation: "অধ্যক্ষ",
    contact: { phone: "01300412131", email: "abdul@example.com" },
  },
  {
    id: "3",
    name: "আবদুল হাই",
    role: "সেক্রেটারি",
    department: "অভিজ্ঞতা: ২০ বছর",
    experience: "২০ বছর",
    photo: "/abdul hai.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01303157537", email: "abdul@example.com" },
  },
  {
    id: "4",
    name: "শাহনাজ পারভিন",
    role: "ভাইস চেয়ারম্যান",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/Female_Placeholder.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01778004290", email: "abdul@example.com" },
  },
  {
    id: "5",
    name: "সানজিদা ফারজানা আতিয়া",
    role: "সদস্য",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/Female_Placeholder.jpg",
    designation: "অধ্যক্ষ",
    contact: { phone: "01720560509", email: "abdul@example.com" },
  },
];

export default function Committee() {
  return (
    <section className="py-6 px-6 md:px-16 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-900 relative overflow-hidden">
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
        {/* Mobile carousel */}
        <div className="md:hidden">
          <div className="relative">
            <div
              id="committee-scroll-container"
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {committeeMembers.map((member) => (
                <div
                  key={member.id}
                  className="min-w-full snap-center flex-shrink-0"
                >
                  <CommitteeCard member={member} />
                </div>
              ))}
            </div>

            {/* Client-side progress bar */}
            <ScrollProgressBar containerId="committee-scroll-container" />
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:block space-y-8">
          <div className="grid grid-cols-3 gap-6">
            {committeeMembers.slice(0, 3).map((member) => (
              <CommitteeCard key={member.id} member={member} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-8 md:max-w-md lg:max-w-2xl mx-auto">
            {committeeMembers.slice(3, 5).map((member) => (
              <CommitteeCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
