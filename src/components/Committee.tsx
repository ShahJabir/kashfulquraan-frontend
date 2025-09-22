"use client";

import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  department: string;
  experience: string;
  photo: string;
  contact?: {
    phone?: string;
    email?: string;
  };
}

const committeeMembers: CommitteeMember[] = [
  {
    id: "1",
    name: "মোঃ ইমন ও নূর নোমান",
    role: "বিষয়: গণিত",
    department: "অভিজ্ঞতা: ৭ বছর",
    experience: "৭ বছর",
    photo: "/committee-member-1.jpg",
  },
  {
    id: "2",
    name: "আবদুর রহমান ভূইয়া",
    role: "বিষয়: ইংরেজি",
    department: "অভিজ্ঞতা: ৩ বছর",
    experience: "৩ বছর",
    photo: "/committee-member-2.jpg",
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
    <section className="py-16 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Committe
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            আমাদের অভিজ্ঞ ও দক্ষ শিক্ষক মণ্ডলী যারা আপনাদের সেবায় নিয়োজিত
          </p>
        </div>

        {/* Committee Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {committeeMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
            >
              {/* Member Photo */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  {/* Placeholder for member photo */}
                  <div className="w-24 h-24 bg-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  {/* Uncomment when you have actual images */}
                  {/* <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover"
                  /> */}
                </div>
              </div>

              {/* Member Info */}
              <div className="p-6">
                {/* Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 font-serif">
                  {member.name}
                </h3>

                {/* Role/Subject */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 bg-orange-500 rounded-sm flex-shrink-0"></div>
                  <p className="text-sm text-gray-700 font-medium">
                    {member.role}
                  </p>
                </div>

                {/* Experience */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-4 h-4 bg-blue-500 rounded-sm flex-shrink-0"></div>
                  <p className="text-sm text-gray-600">{member.department}</p>
                </div>

                {/* Contact Info (if available) */}
                {member.contact && (
                  <div className="space-y-2 pt-4 border-t border-gray-100">
                    {member.contact.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {member.contact.phone}
                        </span>
                      </div>
                    )}
                    {member.contact.email && (
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {member.contact.email}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Button */}
                <div className="mt-4">
                  <button className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8860b] hover:from-[#b8860b] hover:to-[#8b6914] text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 text-sm">
                    যোগাযোগ করুন
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-[#d4c4a0] to-[#e0d1b0] rounded-xl p-8">
            <h3 className="text-2xl font-bold text-[#2c1810] mb-4 font-serif">
              আমাদের শিক্ষক মণ্ডলী সম্পর্কে
            </h3>
            <p className="text-[#2c1810] opacity-80 max-w-3xl mx-auto leading-relaxed mb-6">
              আমাদের প্রতিষ্ঠানে রয়েছে অভিজ্ঞ ও যোগ্য শিক্ষকমণ্ডলী যারা ইসলামী
              শিক্ষার পাশাপাশি আধুনিক শিক্ষায়ও পারদর্শী। তাঁরা শিক্ষার্থীদের
              সর্বাঙ্গীণ উন্নতির জন্য নিরলসভাবে কাজ করে যাচ্ছেন।
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2c1810] mb-2">
                  ৫০+
                </div>
                <div className="text-[#2c1810] opacity-80">অভিজ্ঞ শিক্ষক</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2c1810] mb-2">
                  ১৫+
                </div>
                <div className="text-[#2c1810] opacity-80">বছরের অভিজ্ঞতা</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2c1810] mb-2">
                  ১০০০+
                </div>
                <div className="text-[#2c1810] opacity-80">সফল শিক্ষার্থী</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
