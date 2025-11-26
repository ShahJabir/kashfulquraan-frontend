"use client";
import FeeCard from "@/components/cards/FeeCard";
import CommingSoon from "@/components/CommingSoon";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import MaskedDiv from "@/components/ui/masked-div";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const addressData = [
  {
    id: 1,
    title: "আবাসিক",
    description:
      "আবাসিক শিক্ষাব্যবস্থা শিক্ষার্থীদের শৃঙ্খলা, নৈতিকতা ও সামগ্রিক উন্নয়নে সহায়ক।",
    image: "/placeholder.jpg",
    slug: "residential",
  },
  {
    id: 2,
    title: "অনাবাসিক",
    description:
      "অনাবাসিক শিক্ষাব্যবস্থা শিক্ষার্থীদের সময়নিষ্ঠা, দায়িত্ববোধ ও আত্মনিয়ন্ত্রণে গড়ে তুলতে সহায়তা করে।",
    image: "/placeholder.jpg",
    slug: "non-residential",
  },
  {
    id: 3,
    title: "ডে-কেয়ার",
    description:
      "ডে-কেয়ার শিক্ষার্থীদের সার্বিক বিকাশে সহায়তা করে, যেখানে যত্নসহকারে পাঠদান, পুষ্টিকর খাবার ও সুশৃঙ্খল পরিবেশ নিশ্চিত করা হয়।",
    image: "/placeholder.jpg",
    slug: "daycare",
  },
];

const AddressPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "আবাসন", isActive: true },
  ];
  const ExtraYearlyFees = [
    { category: "বার্ষিক ম্যাগাজিন", amount: "৫০০/-" },
    { category: "হিফয সমাপ্তকারী বার্ষিক অনুষ্ঠান", amount: "৫,০০০/-" },
    { category: "হিফয সবক গ্রহণকারী বার্ষিক অনুষ্ঠান", amount: "২,০০০/-" },
    { category: "নাযেরা সবক গ্রহণকারী বার্ষিক অনুষ্ঠান", amount: "১,৫০০/-" },
    { category: "সাধারণ সকল শিক্ষার্থী বার্ষিক অনুষ্ঠান", amount: "৫০০/-" },
    {
      category: "বার্ষিক (ক্লাস পার্টি) (২ বার), \n আনন্দ আয়োজন ও ছোটো ভ্রমণ",
      amount: "৪০০/-",
    },
    {
      category: "স্ট্যাডি ট্যুর (১ বার), \n আনন্দ আয়োজন ও বড়ো ভ্রমণ",
      amount: "১,০০০/-",
    },
    { category: "অর্ধ-বার্ষিক ও বার্ষিক পরীক্ষা", amount: "৮০০/-" },
    {
      category: "মক্তব, নজেরা ও হিফয বিভাগের বছরে ৪টি পরীক্ষা",
      amount: "৮০০/-",
    },
  ];

  const router = useRouter();

  const handleAddressClick = (addressSlug: string) => {
    router.push(`/address/${addressSlug}`);
  };

  return (
    <div className="dark:bg-gray-900 min-h-screen">
      <Breadcrumb items={breadcrumbItems} />

      {/* <div className="text-center mb-6">
        <div className="inline-block">
          <h2
            className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent"
          >
            আবাসন
          </h2>
          <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-20"></div>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
          আমাদের আবাসন সাথে পরিচিত হন
        </p>
      </div> */}
      {/* <div className="md:flex flex-row items-center justify-center gap-6 mb-12">
        <MagicBento
          textAutoHide={true}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={300}
          particleCount={12}
          glowColor="144, 238, 144"
        />
        <p className="p-6 max-w-2xl text-gray-700 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Necessitatibus beatae nam, delectus odio fugiat excepturi voluptatem.
          Adipisci voluptates assumenda eius. Iste non quaerat modi tempora,
          esse ad vero perspiciatis voluptate harum est temporibus neque iusto
          culpa. Consectetur repellendus veritatis mollitia consequatur,
          reprehenderit id temporibus. Doloribus quos in quaerat ipsa, cumque
          iure nostrum possimus? Quaerat suscipit ad ducimus sed delectus velit,
          eius sint amet et labore deleniti provident quod distinctio
          perspiciatis molestias, laudantium officiis eum doloremque porro
          aspernatur ipsam. Illo eligendi delectus officiis amet cupiditate
          facilis aliquam et molestias rerum praesentium quis quisquam fuga, sit
          reiciendis eveniet impedit vel sequi saepe.
        </p>
      </div> */}
      <div className="py-6 px-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-900 relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-12">
          {addressData.map((address) => (
            <div
              key={address.id}
              className="relative group cursor-pointer"
              onClick={() => handleAddressClick(address.slug)}
            >
              {/* Circular Arrow Button - Position alternates based on rotation */}
              <button
                className="absolute right-4 z-20 w-20 h-20 md:w-32 md:h-32 lg:w-24 lg:h-24 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-[#62ad25]/20 dark:border-emerald-500/20 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#69d35b] dark:hover:bg-emerald-600 hover:text-white hover:scale-125 shadow-lg group/btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddressClick(address.slug);
                }}
              >
                <ArrowUpRight className="w-14 h-14 text-[#69d35b] dark:text-emerald-400 group-hover/btn:text-white transition-colors duration-300" />
              </button>

              {/* MaskedDiv with Course Image */}
              <div className="relative overflow-hidden">
                <MaskedDiv
                  maskType="type-1"
                  className="transition-all duration-500 bg-gradient-to-br from-[rgba(212,175,55,0.15)] to-[rgba(244,208,63,0.1)] dark:from-[rgba(16,185,129,0.15)] dark:to-[rgba(20,184,166,0.1)]"
                  size={1}
                >
                  <Image
                    src={address.image}
                    height={300}
                    width={300}
                    alt={address.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 dark:group-hover:brightness-125"
                  />
                </MaskedDiv>
              </div>

              {/* Course Content */}
              <div className="absolute bottom-4 z-10">
                <div className="p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-bold text-green-400 dark:text-emerald-400 mb-2 line-clamp-1">
                    {address.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-500 mb-3 line-clamp-2">
                    {address.description}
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
      {/* Exam Routine */}
      <div className="mx-12">
        <FeeCard
          title="খাবার রুটিন"
          feeData={ExtraYearlyFees}
          headerColor="green"
        />
      </div>
    </div>
  );
};

export default AddressPage;
