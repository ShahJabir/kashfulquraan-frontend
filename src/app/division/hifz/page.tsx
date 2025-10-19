"use client";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { NormalCard } from "@/components/cards/NormalCard";
import { NoticeCard } from "@/components/cards/NoticeCard";
import React from "react";
import {
  BookOpen,
  Clock,
  Star,
  Heart,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
import MaskedDiv from "@/components/ui/masked-div";
import { useRouter } from "next/navigation";
import CommingSoon from "@/components/CommingSoon";

const courseIcons = [
  {
    id: 1,
    title: "শুনানি বিভাগ",
    subtitle: "কুরআন হিফজ",
    icon: BookOpen,
    color: "#62ad25",
    slug: "shunani",
    image: "/placeholder.jpg",
    bgGradient: "linear-gradient(135deg, #62ad25, #15b300)",
    features: [
      "সম্পূর্ণ কুরআন মুখস্থকরণ",
      "তারতীল ও তাজভীদসহ তিলাওয়াত",
      "নিয়মিত দওর ও মুরাজায়া",
    ],
  },
  {
    id: 2,
    title: "নূরানী মক্তব",
    subtitle: "প্রাথমিক শিক্ষা",
    icon: Star,
    color: "#62ad25",
    slug: "nurani",
    image: "/placeholder.jpg",
    bgGradient: "linear-gradient(135deg, #62ad25, #15b300)",
    features: [
      "আরবী অক্ষর পরিচয়",
      "কুরআন শুদ্ধ উচ্চারণ",
      "নূরানী তরীকায় শিক্ষা",
    ],
  },
  {
    id: 3,
    title: "নজরানা বিভাগ",
    subtitle: "কুরআন শিক্ষা",
    icon: Heart,
    slug: "nazrana",
    color: "#62ad25",
    image: "/placeholder.jpg",
    bgGradient: "linear-gradient(135deg, #62ad25, #15b300)",
    features: [
      "কুরআন তিলাওয়াত শিক্ষা",
      "তাজভীদের নিয়মকানুন",
      "মাখরাজ ও সিফাত",
    ],
  },
];

const HifzPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "হিফজ বিভাগ", isActive: true },
  ];

  const commingSoon = true;
  const router = useRouter();

  const handleDepartmentClick = (depSlug: string) => {
    router.push(`/division/hifz/${depSlug}`);
  };

  const hifzRules = [
    "হিফজ ক্লাস পরিচালনা ও ছুটির ক্ষেত্রে একাডেমিক ক্যালেন্ডারের অনুসরণ করা হবে। এর বাইরে স্বতন্ত্র ছুটি প্রদানা নয়। এমতে প্রয়োজনে ছুটি নিতে হলে অবিভাবকের পক্ষ থেকে লিখিত আবেদন করতে হবে। ভর্তির পর নতুন শিক্ষার্থীদের ছয়মাস সাক্ষাৎকার একাডেমিক ছুটি পারে। তারপর প্রতিষ্ঠান একাডেমিক ছুটি থাকেন। প্রতি দুইমাস পরপত চারিত্রিক ছুটি থাকেন।",
    "প্রভাতি অধিবেশন: সালতুল ফজরের পর থেকে জোহরের ক্লাস শুরু পর্যন্ত (৫:৩০টি-৮:৩০টি)",
    "দিবা অধিবেশন: জোহরের ক্লাস (৯টা-১২টা), মাসখালা ক্লাস (আল ফতী) ও বিকালের ক্লাস (৪টা-৫টা)",
    "দৈনিক অধিবেশন: সালতুল মাগরিবের পর থেকে সালতুল এশা পর্যন্ত (৬টা-৯টা)",
    "হিফজ শিক্ষার্থীদের নিয়মিত ক্লাস করা বাধ্যতামূলক। যদি কোনো শিক্ষার্থী পূর্বমুতি ছাড়া ক্লাসে উপস্থিত না থাকেন।",
    "হিফজ শিক্ষার্থীদের জোহরের ক্লাস চলাকালীন মন্দর অন্যত্র বিশেষ কোনো অনুষ্ঠানে অংশগ্রহণ করতে পারবেন না।",
    "হিফজ প্রশিক্ষণের জোহরের ক্লাসে উপস্থিত শিক্ষার্থী (বিশেষত, ইতিবাচক, আদাব, গঠিত) উপস্থিত নিয়মিত আছে তখন পরন যেতে পারেন।",
    "সাধুত ও ব্যতিক্রমে ক্লাসের সময়সূচিতে নিয়ে সময়সূচি করে হিফজ, নুরানী ও নাজেরার ক্লাসের সময়সূচি নির্বাহ করা হয়।",
    "মত্তুদ্ধে নাজরানার মিশনের শিক্ষার্থীদের গেখামনাত পরাজিতিম প্রয়োজনীয় বিষয়াবলী গেখারই নিয়ে যেতে পারবেন।",
  ];


  if (commingSoon) {
    return (
      <div>
        <CommingSoon />
      </div>
    )
  }

  return (

    <div>
      <div>
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <div
        className="min-h-screen relative overflow-hidden"
        style={{
          backgroundImage: `url('/islamic-pattern.svg')`,
          backgroundRepeat: "repeat",
          backgroundSize: "100px 100px",
          backgroundColor: "#e8dcc0",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#e8dcc0]/90 to-[#f2e9d3]/90"></div>

        <div className="container mx-auto px-4 py-8 relative z-10">
          {/* Header Section */}
          <div className="text-center mb-12 pt-8">
            <div className="inline-block">
              <h1 className="text-4xl md:text-5xl font-bold pb-2 mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
                হিফজ ও নূরানী শিক্ষার্থীদের নিয়মাবলী
              </h1>
              <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-96"></div>
            </div>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto mt-6 leading-relaxed">
              পবিত্র কুরআন মজীদ হিফজ ও তিলাওয়াতে দক্ষতা অর্জনের জন্য বিশেষ
              নিয়মাবলী
            </p>
          </div>

          {/* Department Overview - WITH MASKED DIV */}
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
            {courseIcons.map((dept) => {
              const Icon = dept.icon;
              return (
                <div key={dept.id} className="relative group cursor-pointer">
                  {/* Circular Arrow Button */}
                  <button
                    className="absolute right-4 z-20  w-20 h-20 md:w-40 md:h-40 lg:w-25 lg:h-25 bg-white/90 backdrop-blur-sm border border-[#62ad25]/20 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#69d35b] hover:text-white hover:scale-130 shadow-lg group/btn"
                    onClick={() => handleDepartmentClick(dept.slug)}
                    aria-label={`View ${dept.title}`}
                  >
                    <ArrowUpRight className="w-15 h-15 text-[#69d35b] group-hover/btn:text-white transition-colors duration-300" />
                  </button>

                  {/* MaskedDiv with Department Image */}
                  <div className="relative overflow-hidden">
                    <MaskedDiv
                      maskType="type-1"
                      className="transition-all duration-500"
                      backgroundColor={dept.bgGradient}
                      size={1}
                    >
                      <Image
                        src={dept.image}
                        height={591}
                        width={460}
                        alt={dept.title}
                        className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110"
                        priority={dept.id === 1}
                      />
                    </MaskedDiv>
                  </div>

                  {/* Department Content — Over Image (like course layout) */}
                  <div className="absolute bottom-4 z-10 w-full">
                    <div className="md:p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 mx-4">
                      {/* Header */}
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${dept.color}30` }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: dept.color }}
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-black mb-0.5">
                            {dept.title}
                          </h3>
                          <p className="text-xs text-black">{dept.subtitle}</p>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-1.5">
                        {dept.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <div
                              className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                              style={{ backgroundColor: dept.color }}
                            ></div>
                            <p className="text-xs text-gray-600 leading-tight">
                              {feature}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Class Schedule */}
          <div className="mb-12">
            <NormalCard
              title="ক্লাসের সময়সূচি"
              headerColor="green"
              patternIntensity="light"
            >
              <div className="space-y-6">
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-[#62ad25]" />
                      <h3 className="text-lg font-bold text-[#2c1810]">
                        প্রভাতি অধিবেশন
                      </h3>
                    </div>
                    <div className="space-y-2 text-[#2c1810]">
                      <p className="text-sm">
                        <strong>সময়:</strong> সালাতুল ফজরের পর থেকে জোহরের
                        ক্লাস শুরু পর্যন্ত
                      </p>
                      <p className="text-sm">
                        <strong>সময়সূচি:</strong> ৫:৩০টি - ৮:৩০টি
                      </p>
                      <p className="text-sm text-gray-600">
                        দৈনিক সবক ও মুরাজায়া
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-[#d4af37]" />
                      <h3 className="text-lg font-bold text-[#2c1810]">
                        দিবা অধিবেশন
                      </h3>
                    </div>
                    <div className="space-y-2 text-[#2c1810]">
                      <p className="text-sm">
                        <strong>জোহরের ক্লাস:</strong> ৯টা - ১২টা
                      </p>
                      <p className="text-sm">
                        <strong>মাসখালা ক্লাস:</strong> আল ফতী
                      </p>
                      <p className="text-sm">
                        <strong>বিকালের ক্লাস:</strong> ৪টা - ৫টা
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-[#8b6914]" />
                      <h3 className="text-lg font-bold text-[#2c1810]">
                        দৈনিক অধিবেশন
                      </h3>
                    </div>
                    <div className="space-y-2 text-[#2c1810]">
                      <p className="text-sm">
                        <strong>সময়:</strong> সালাতুল মাগরিবের পর থেকে সালাতুল
                        এশা পর্যন্ত
                      </p>
                      <p className="text-sm">
                        <strong>সময়সূচি:</strong> ৬টা - ৯টা
                      </p>
                      <p className="text-sm text-gray-600">
                        দওর ও হিফজ মুরাজায়া
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </NormalCard>
          </div>

          {/* Detailed Rules */}
          <div className="mb-12">
            <NormalCard
              title="হিফজ শিক্ষার্থীদের বিস্তারিত নিয়মাবলী"
              headerColor="green"
              patternIntensity="light"
            >
              <div className="space-y-6">
                <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                  <div className="space-y-1">
                    {hifzRules.map((rule, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50/50 transition-colors duration-200"
                      >
                        <span className="text-[#62ad25] text-lg mt-1 flex-shrink-0 font-bold">
                          {index + 1}.
                        </span>
                        <p className="text-[#2c1810] leading-relaxed text-sm md:text-base">
                          {rule}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </NormalCard>
          </div>

          {/* Important Notice */}
          <NoticeCard title="গুরুত্বপূর্ণ নির্দেশনা" type="warning">
            <div className="space-y-3">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-bold text-[#2c1810] mb-1">
                  📖 হিফজ বিভাগের মূলনীতি:
                </h4>
                <ul className="space-y-2 text-[#2c1810] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#d4af37] font-bold">•</span>
                    <span>
                      নিয়মিত উপস্থিতি অত্যাবশ্যক - কোনো অনুপস্থিতি পূর্বানুমতি
                      সাপেক্ষে
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d4af37] font-bold">•</span>
                    <span>
                      একাডেমিক ক্যালেন্ডার অনুযায়ী ছুটির দিন নির্ধারিত
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d4af37] font-bold">•</span>
                    <span>
                      হিফজ, নূরানী ও নজরানা ক্লাসের সমন্বিত সময়সূচি অনুসরণীয়
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d4af37] font-bold">•</span>
                    <span>
                      প্রতিটি অধিবেশনে পূর্ণ মনোযোগ ও অংশগ্রহণ বাধ্যতামূলক
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </NoticeCard>
        </div>
      </div>
    </div>
  );
};

export default HifzPage;
