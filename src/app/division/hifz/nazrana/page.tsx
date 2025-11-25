import { Breadcrumb } from "@/components/ui/breadcrumb";
import { NormalCard } from "@/components/cards/NormalCard";
import { NoticeCard } from "@/components/cards/NoticeCard";
import React from "react";
import { BookOpen, Clock, Users, Heart, Music, Volume2 } from "lucide-react";
import CommingSoon from "@/components/CommingSoon";


const NazranaPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "হিফয বিভাগ", href: "/division/hifz" },
    { label: "নজরানা বিভাগ", isActive: true },
  ];

  const nazranaLevels = [
    {
      level: "প্রাথমিক নজরানা",
      description: "কুরআনের প্রাথমিক পাঠ ও শুদ্ধ উচ্চারণ",
      focus: "মাখরাজ ও হরকত",
      color: "bg-rose-500",
    },
    {
      level: "মধ্যম নজরানা",
      description: "তাজভীদের নিয়মানুযায়ী তিলাওয়াত",
      focus: "মাদ্দ ও গুন্নাহ",
      color: "bg-blue-500",
    },
    {
      level: "উন্নত নজরানা",
      description: "সুন্দর কণ্ঠে কুরআন তিলাওয়াত",
      focus: "তারতীল ও তরন্নুম",
      color: "bg-purple-500",
    },
    {
      level: "বিশেষজ্ঞ নজরানা",
      description: "বিভিন্ন ক্বিরাআতে পারদর্শিতা",
      focus: "মাকামাত ও লাহন",
      color: "bg-orange-500",
    },
  ];

  const tajweedRules = [
    {
      rule: "মাখরাজ",
      description: "প্রতিটি হরফের সঠিক উচ্চারণ স্থান",
      examples: ["হলক", "লিসান", "শাফাতান"],
    },
    {
      rule: "সিফাত",
      description: "হরফের গুণাবলী ও বৈশিষ্ট্য",
      examples: ["জাহর", "হামস", "ইস্তিয়ালা"],
    },
    {
      rule: "মাদ্দ",
      description: "টান বা দীর্ঘায়নের নিয়ম",
      examples: ["মাদ্দে তাবী'ঈ", "মাদ্দে মুনফাসিল", "মাদ্দে মুত্তাসিল"],
    },
    {
      rule: "গুন্নাহ",
      description: "নাকের মাধ্যমে উচ্চারণ",
      examples: ["নূন সাকিন", "তানভীন", "মীম সাকিন"],
    },
    {
      rule: "ইদগাম",
      description: "দুটি হরফের একত্রীকরণ",
      examples: ["বিগুন্নাহ", "বিলা গুন্নাহ"],
    },
    {
      rule: "ইযহার",
      description: "স্পষ্ট উচ্চারণ",
      examples: ["হামযা", "আইন", "হা"],
    },
  ];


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
      <div className="absolute inset-0 bg-gradient-to-r from-[#e8dcc0]/90 to-[#f2e9d3]/90 dark:from-gray-900/90 dark:to-gray-800/90"></div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        

        {/* Header Section */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-block">
            <h1 className="text-4xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-custom-green-light to-custom-green-dark bg-clip-text text-transparent">
              নজরানা বিভাগ
            </h1>
            <div className="h-1 bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-full mx-auto w-64"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mt-6 leading-relaxed">
            কুরআন মজীদের সুন্দর তিলাওয়াত ও তাজভীদের নিয়মকানুন শিক্ষা
          </p>
        </div>

        {/* Introduction */}
        <div className="mb-12">
          <NormalCard
            title="নজরানা বিভাগ পরিচিতি"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <Heart className="w-6 h-6 text-[#8b6914]" />
                      <h3 className="text-xl font-bold text-[#2c1810]">
                        নজরানার গুরুত্ব
                      </h3>
                    </div>
                    <p className="text-[#2c1810] leading-relaxed mb-4">
                      নজরানা হলো কুরআন মজীদের শুদ্ধ ও সুন্দর তিলাওয়াতের শিল্প।
                      এটি শুধু পড়া নয়, বরং আল্লাহর কালামকে যথাযথ সম্মান ও
                      শ্রদ্ধার সাথে উচ্চারণ করার একটি পূর্ণাঙ্গ পদ্ধতি।
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-[#2c1810]">
                          তাজভীদের নিয়মানুযায়ী তিলাওয়াত
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-[#2c1810]">
                          সুর ও তালের সমন্বয়
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-[#2c1810]">
                          আধ্যাত্মিক উন্নতি
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <Volume2 className="w-6 h-6 text-[#62ad25]" />
                      <h3 className="text-xl font-bold text-[#2c1810]">
                        শিক্ষার উদ্দেশ্য
                      </h3>
                    </div>
                    <p className="text-[#2c1810] leading-relaxed mb-4">
                      প্রতিটি মুসলমানকে কুরআন মজীদ সুন্দর ও শুদ্ধভাবে তিলাওয়াত
                      করার যোগ্যতা প্রদান এবং তাজভীদের সকল নিয়মকানুনে পারদর্শী
                      করে তোলা।
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-[#2c1810]">
                          মাখরাজের শুদ্ধতা
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-[#2c1810]">
                          সিফাতের যথাযথ প্রয়োগ
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-[#2c1810]">
                          আবৃত্তিতে দক্ষতা
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Learning Levels */}
        <div className="mb-12">
          <NormalCard
            title="নজরানার স্তরসমূহ"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {nazranaLevels.map((level, index) => (
                  <div
                    key={index}
                    className="bg-white/90 backdrop-blur-sm rounded-lg p-6 border-l-4 border-[#8b6914]"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-10 h-10 ${level.color} rounded-full flex items-center justify-center text-white font-bold`}
                      >
                        {index + 1}
                      </div>
                      <h3 className="text-lg font-bold text-[#2c1810]">
                        {level.level}
                      </h3>
                    </div>
                    <p className="text-[#2c1810] mb-2">{level.description}</p>
                    <div className="flex items-center gap-2">
                      <Music className="w-4 h-4 text-[#056608]" />
                      <span className="text-sm text-gray-600">
                        ফোকাস: {level.focus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Tajweed Rules */}
        <div className="mb-12">
          <NormalCard
            title="তাজভীদের মূল নিয়মাবলী"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {tajweedRules.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/90 backdrop-blur-sm rounded-lg p-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-[#62ad25]/10 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-[#62ad25]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#2c1810]">
                        {item.rule}
                      </h3>
                    </div>
                    <p className="text-[#2c1810] mb-3 text-sm">
                      {item.description}
                    </p>
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-[#8b6914]">
                        উদাহরণ:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.examples.map((example, exampleIndex) => (
                          <span
                            key={exampleIndex}
                            className="bg-[#62ad25]/10 text-[#62ad25] px-2 py-1 rounded text-xs"
                          >
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Class Schedule */}
        <div className="mb-12">
          <NormalCard
            title="নজরানা ক্লাসের সময়সূচি"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-6 h-6 text-[#d4af37]" />
                    <h3 className="text-lg font-bold text-[#2c1810]">
                      প্রাথমিক শ্রেণী
                    </h3>
                  </div>
                  <div className="space-y-2 text-[#2c1810]">
                    <p className="text-sm">
                      <strong>সময়:</strong> ৯:০০ - ১০:৩০
                    </p>
                    <p className="text-sm">
                      <strong>বিষয়:</strong> মাখরাজ ও সিফাত
                    </p>
                    <p className="text-sm text-gray-600">বয়স: ৮-১২ বছর</p>
                  </div>
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-6 h-6 text-[#d4af37]" />
                    <h3 className="text-lg font-bold text-[#2c1810]">
                      মধ্যম শ্রেণী
                    </h3>
                  </div>
                  <div className="space-y-2 text-[#2c1810]">
                    <p className="text-sm">
                      <strong>সময়:</strong> ১১:০০ - ১২:৩০
                    </p>
                    <p className="text-sm">
                      <strong>বিষয়:</strong> তাজভীদ নিয়ম
                    </p>
                    <p className="text-sm text-gray-600">বয়স: ১৩-১৭ বছর</p>
                  </div>
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-6 h-6 text-[#d4af37]" />
                    <h3 className="text-lg font-bold text-[#2c1810]">
                      উন্নত শ্রেণী
                    </h3>
                  </div>
                  <div className="space-y-2 text-[#2c1810]">
                    <p className="text-sm">
                      <strong>সময়:</strong> ৩:০০ - ৪:৩০
                    </p>
                    <p className="text-sm">
                      <strong>বিষয়:</strong> ক্বিরাআত ও তরন্নুম
                    </p>
                    <p className="text-sm text-gray-600">বয়স: ১৮+ বছর</p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Learning Benefits */}
        <div className="mb-12">
          <NormalCard
            title="নজরানা শিক্ষার উপকারিতা"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 text-center">
                  <div className="w-16 h-16 bg-[#62ad25]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-[#62ad25]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2c1810] mb-2">
                    আধ্যাত্মিক উন্নতি
                  </h3>
                  <p className="text-sm text-gray-600">
                    কুরআনের সুন্দর তিলাওয়াত অন্তরে প্রশান্তি আনে এবং আল্লাহর
                    নৈকট্য লাভে সহায়ক।
                  </p>
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 text-center">
                  <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Volume2 className="w-8 h-8 text-[#d4af37]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2c1810] mb-2">
                    কণ্ঠের উন্নতি
                  </h3>
                  <p className="text-sm text-gray-600">
                    নিয়মিত অনুশীলনে কণ্ঠস্বর সুন্দর ও মধুর হয় এবং উচ্চারণ
                    শুদ্ধ হয়।
                  </p>
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 text-center">
                  <div className="w-16 h-16 bg-[#8b6914]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-[#8b6914]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2c1810] mb-2">
                    সামাজিক মর্যাদা
                  </h3>
                  <p className="text-sm text-gray-600">
                    সুন্দর কুরআন তিলাওয়াতকারী সমাজে বিশেষ সম্মান ও মর্যাদার
                    অধিকারী হন।
                  </p>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Important Guidelines */}
        <NoticeCard title="নজরানা বিভাগের নির্দেশিকা" type="success">
          <div className="space-y-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-bold text-[#2c1810] mb-3">
                🎵 তিলাওয়াত শিক্ষার নীতিমালা:
              </h4>
              <ul className="space-y-2 text-[#2c1810] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#8b6914] font-bold">•</span>
                  <span>
                    তাজভীদের নিয়মানুযায়ী শুদ্ধ উচ্চারণ সর্বাগ্রে প্রাধান্য
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8b6914] font-bold">•</span>
                  <span>ধীরে ধীরে ও ধৈর্য সহকারে অনুশীলন - তাড়াহুড়ো নয়</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8b6914] font-bold">•</span>
                  <span>প্রতিদিন ন্যূনতম ৪৫ মিনিট অনুশীলন বাধ্যতামূলক</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8b6914] font-bold">•</span>
                  <span>শিক্ষকের তত্ত্বাবধানে ব্যক্তিগত ও দলগত অনুশীলন</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8b6914] font-bold">•</span>
                  <span>
                    মাসিক প্রতিযোগিতা ও বার্ষিক সম্মেলনে অংশগ্রহণের সুযোগ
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

export default NazranaPage;
