"use client";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import { InteractiveCardWrapper } from "./InteractiveCardWrapper";
import { CommitteeMember } from "@/types/committee";

interface CommitteeCardProps {
  member: CommitteeMember;
}

export function CommitteeCard({ member }: CommitteeCardProps) {
  return (
    <InteractiveCardWrapper>
      {/* Member Photo */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center relative z-20">
          {/* Glowing Effect on Photo Area */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/10 to-[#f4d03f]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Placeholder for member photo */}
          <div className="w-24 h-24 bg-gradient-to-br from-[#d4af37] to-[#f4d03f] rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300 relative z-30">
            <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37] to-[#f4d03f] rounded-full blur opacity-0 group-hover:opacity-50 transition-opacity duration-300 scale-110" />
            <span className="text-white text-2xl font-bold relative z-10">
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
        <h3 className="text-lg font-bold text-gray-900 mb-2 font-serif group-hover:text-[#8b6914] transition-colors duration-300">
          {member.name}
        </h3>

        {/* Role/Subject */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-4 h-4 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-sm flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow duration-300"></div>
          <p className="text-sm text-gray-700 font-medium group-hover:text-[#8b6914] transition-colors duration-300">
            {member.role}
          </p>
        </div>

        {/* Experience */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-blue-600 rounded-sm flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow duration-300"></div>
          <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
            {member.department}
          </p>
        </div>

        {/* Contact Info (if available) */}
        {member.contact && (
          <div className="space-y-2 pt-4 border-t border-gray-100 group-hover:border-[#d4af37]/30 transition-colors duration-300">
            {member.contact.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400 group-hover:text-[#d4af37] transition-colors duration-300" />
                <span className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {member.contact.phone}
                </span>
              </div>
            )}
            {member.contact.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400 group-hover:text-[#d4af37] transition-colors duration-300" />
                <span className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {member.contact.email}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Action Button */}
        <div className="mt-4">
          <button className="w-full bg-gradient-to-r from-[#37d46b] to-[#0bb831] hover:from-[#3ff47b] hover:to-[#37d466] text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 text-sm transform hover:scale-105 shadow-md hover:shadow-lg hover:text-black hover:text-semi-bold">
            যোগাযোগ করুন
          </button>
        </div>
      </div>
    </InteractiveCardWrapper>
  );
}
