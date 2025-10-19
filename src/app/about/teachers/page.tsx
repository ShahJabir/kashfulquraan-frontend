import { CommitteeCard } from "@/components/cards/CommitteeCard";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CommitteeMember } from "@/types/committee";

import React from "react";

const teachersPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "শিক্ষক মন্ডলীর তথ্য", isActive: true },
  ];

  // const featureCards = [
  //   {
  //     id: 1,
  //     title: "Learn about our history",
  //     image: {
  //       src: "/placeholder.jpg",
  //       alt: "Historical Islamic architecture with arched corridors",
  //     },
  //     cta: {
  //       text: "Learn more",
  //       href: "/history",
  //     },
  //     bgColor: "bg-blue-50",
  //   },
  //   {
  //     id: 2,
  //     title: "Our Mission and Vision",
  //     image: {
  //       src: "/placeholder.jpg",
  //       alt: "Beautiful white mosque with blue sky background",
  //     },
  //     cta: {
  //       text: "Learn more",
  //       href: "/mission-vision",
  //     },
  //     bgColor: "bg-blue-50",
  //   },
  //   {
  //     id: 3,
  //     title: "See what we offer at a glance",
  //     image: {
  //       src: "/placeholder.jpg",
  //       alt: "Students in traditional dress reading books",
  //     },
  //     cta: {
  //       text: "Learn more",
  //       href: "/offerings",
  //     },
  //     bgColor: "bg-purple-50",
  //   },
  // ];

  const committeeMembers: CommitteeMember[] = [
    {
      id: "1",
      name: "",
      role: "",
      department: "",
      experience: "",
      photo: "/male-placeholder.jpg",
      designation: "অধ্যক্ষ",
      contact: { phone: "", email: "" },
    },
    {
        id: "2",
        name: "",
        role: "",
        department: "",
        experience: "",
        photo: "/male-placeholder.jpg",
        designation: "অধ্যক্ষ",
        contact: { phone: "", email: "" },
      },


      {
        id: "3",
        name: "",
        role: "",
        department: "",
        experience: "",
        photo: "/male-placeholder.jpg",
        designation: "অধ্যক্ষ",
        contact: { phone: "", email: "" },
      },
      {
        id: "4",
        name: "",
        role: "",
        department: "",
        experience: "",
        photo: "/male-placeholder.jpg",
        designation: "অধ্যক্ষ",
        contact: { phone: "", email: "" },
      },
      {
        id: "5",
        name: "",
        role: "",
        department: "",
        experience: "",
        photo: "/male-placeholder.jpg",
        designation: "অধ্যক্ষ",
        contact: { phone: "", email: "" },
      },
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="text-center mb-6">
        <div className="inline-block">
          <h2
            className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent"
          >
            শিক্ষক মন্ডলীর তথ্য
          </h2>
          <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-20"></div>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
          আমাদের অভিজ্ঞ ও দক্ষ শিক্ষকমন্ডলীর সাথে পরিচিত হন
        </p>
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
      <div className="my-16 px-4 md:px-8 lg:px-16">
        {/* <FeatureCardsGrid cards={featureCards} /> */}
      </div>
    </div>
  );
};

export default teachersPage;
