import { Breadcrumb } from "@/components/ui/breadcrumb";
import { NoticeCard } from "@/components/cards/NoticeCard";
import { NormalCard } from "@/components/cards/NormalCard";
import React from "react";
import { Home, Users, Clock, BookOpen, Shield, Utensils } from "lucide-react";
import { div } from "framer-motion/client";
import CommingSoon from "@/components/CommingSoon";

const ResidentialPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "ঠিকানা", href: "/address" },
    { label: "আবাসিক", isActive: true },
  ];

  const residentialRules = [
    "নির্ধারিত ক্লাসের / বয়সের ওপর মাত্রটি বিবেচনায় শিক্ষার্থীদের আবাসিক ভর্তি নেওয়া হয় ।",
    "ক্লাস চলাকালীন আবাসিক শিক্ষার্থীরা ছুটি ছাড়া বেড়িকমে অবস্থান করতে পারবে না ।",
    "সাধারণ ও বিশেষ ক্লাসে সকলের উপস্থিত থাকা ব্যবস্থামূলক ।",
    "বিশেষ ও সাক্ষাৎকারীন ক্লাসে শেষে রাত্রে স্ব স্ব কক্ষে অবস্থান করতে পারবে ।",
    "রাত ১০.৩০টার পর কক্ষের বাতি বন্ধ করে ঘুমাতে হবে । এসম কোনো কাজ করা যাবে না মাত্রে অন্য কোনো সমস্যা সৃষ্টি হয় ।",
    "প্ৰাভীর্নদের নিয়মিত কাজ কর্ম ও যথোযথী যথাসময়ে করতে হবে ।",
    "হাত-পাের নখ ছোটো ও পরিকার রাখতে হবে । মাথার চুল সুন্দর ও নিয়ম অনুযায়ী পরিকার রাখতে হবে ।",
    "আবাসিক শিক্ষার্থীরা ব্যতিক্রম মোবাইল কোন সাথে রাখতে পারবে না ।",
    "অভিভাবকগণ শিক্ষার্থীকে সময় মতো টাকা সরবরাহ না দিয়ে পরিকার বা শিক্ষিকার মাধ্যমে দেবেন।",
    "অভিভাবকগণ সাক্ষোদের সময় পাকোটে খাবার যেমন- বিস্কুট, চিড়া, মুড়ি, বিদিন কলসুল টিউটরে অনুমতিক্রমে সরবরাহ করতে পারবেন । এছাড়াও অভিভাবক প্রয়োজনীয় চাদল, কাথা অন্যান্য কাপড় টিউটরে মাধ্যমে সরবরাহ করতে পারবেন ।",
    "বোহিজ সুপারের অনুমতি ছাড়া কোনো অতিরিক্ত নাস্তা ও খাওয়ানো যাবে না ।",
    "বোহিজ সুপারের অনুমতি ছাড়া মাদরাসার বাহিরে যাওয়া যাবে না ।",
    "একাডেমিক ছুটি হলে অভিভাবক শিক্ষার্থীকে বাসায় নিতে পারবেন ।",
    "বিনা অনুমতিতে কেউ অন্যের রুমের ব্যবহার করতে পারবে না ।",
    "অহেরোজনে কেউ অন্যের রুম প্রবেশ করতে পারবেন ।",
    "ডেভিসিংহ অন্যান্য কাপড় নিজ নিজ দায়িত্বে শুকিতে রাখতে হবে ।",
    "দয়িলা-আবেলা নির্ধারিত স্থানে/স্থুলিতে ফেলতে হবে । কোনো অবস্থাতেই জানালা দিয়ে বাহিরে ফেলা যাবে না ।",
  ];

  const comingSoon = true;

  if (comingSoon) {
    return (
      <CommingSoon />
    );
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
            <h1 className="text-4xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
              হিফয-মক্তব ও জেনারেল শিক্ষার্থীদের আবাসিক
            </h1>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-80"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mt-6 leading-relaxed">
            মানসম্মত শিক্ষা ও নৈতিক চরিত্র গঠনে সম্পূর্ণ আবাসিক ব্যবস্থাপনা
          </p>
        </div>

        {/* Introduction Section */}
        <div className="mb-12">
          <NormalCard
            title="আবাসিক শিক্ষা ব্যবস্থাপনা"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Home className="w-6 h-6 text-[#62ad25]" />
                  <h3 className="text-xl font-bold text-[#2c1810]">
                    আবাসিক ব্যবস্থাপনার উদ্দেশ্য
                  </h3>
                </div>
                <div className="space-y-4 text-[#2c1810] leading-relaxed">
                  <p>
                    আবাসিক ব্যবস্থাপনার মাধ্যমে একজন শিক্ষার্থীকে নিয়মিত
                    নির্দিষ্ট তত্ত্বাবধানে জৈতিকতাসম্পন্ন দক্ষ দেশপ্রেমিক মানুষ
                    হিসাবে করা সম্ভব হয় । দূরে অবস্থানত শিক্ষার্থীদের কথা
                    বিবেচনা করে মানুষের আধুনিক শিক্ষানার পরিবেশে আবাসিকদের
                    ব্যবস্থা করা হয়েছে ।
                  </p>
                  <p>
                    আবাসিক শিক্ষার্থীদের নিয়মিত রুটিম অনুযায়ী দৈনন্দিন
                    পড়াশুনা এবং অন্যান্য কার্যক্রম করতে হয় । আবাসিক
                    শিক্ষার্থীদের সবসময় আবাসিক তত্ত্বাবধানের জন্য রয়েছে
                    জৈতিকতাসম্পন্ন দক্ষ হাউজ টিউটর / শিক্ষিকা ও কোয়ার্টারপেয়ার
                    ।
                  </p>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Supervision & Facilities */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <NormalCard
            title="তত্ত্বাবধান ব্যবস্থা"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-[#62ad25]" />
                <h4 className="font-bold text-[#2c1810]">দক্ষ তত্ত্বাবধায়ক</h4>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="space-y-3 text-sm text-[#2c1810]">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                    <p>জৈতিকতাসম্পন্ন দক্ষ হাউজ টিউটর</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                    <p>অভিজ্ঞ শিক্ষিকামন্ডলী</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                    <p>২৪ ঘন্টা কোয়ার্টারপেয়ার</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                    <p>নিয়মিত পর্যবেক্ষণ</p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>

          <NormalCard
            title="দৈনিক রুটিন"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-[#d4af37]" />
                <h4 className="font-bold text-[#2c1810]">সময়সূচী</h4>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="space-y-3 text-sm text-[#2c1810]">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                    <p>নিয়মিত নামাজ ও তিলাওয়াত</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                    <p>সাধারণ ও বিশেষ ক্লাস</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                    <p>অধ্যয়ন ও হোমওয়ার্ক</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                    <p>রাত ১০.৩০টায় ঘুম</p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>

          <NormalCard
            title="নিরাপত্তা ব্যবস্থা"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-[#8b6914]" />
                <h4 className="font-bold text-[#2c1810]">সুরক্ষা</h4>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="space-y-3 text-sm text-[#2c1810]">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p>মোবাইল ফোন নিষিদ্ধ</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p>অনুমতি ছাড়া বাইরে যাওয়া নিষেধ</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p>রুম ভিজিট নিয়ন্ত্রণ</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p>নির্ধারিত এলাকায় বর্জ্য ফেলা</p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Detailed Rules Section */}
        <div className="mb-12">
          <NormalCard
            title="আবাসিক নিয়মাবলী"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-6 h-6 text-[#62ad25]" />
                  <h3 className="text-xl font-bold text-[#2c1810]">
                    বিস্তারিত নিয়মাবলী
                  </h3>
                </div>
                <div className="space-y-1 ">
                  {residentialRules.map((rule, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2 p-1 rounded-lg hover:bg-green-50/50 transition-colors duration-200"
                    >
                      <span className="text-[#62ad25] text-lg mt-1 flex-shrink-0 font-bold">
                        ❖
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

        {/* Parent Guidelines */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <NormalCard
            title="অভিভাবকদের নির্দেশনা"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Utensils className="w-5 h-5 text-[#d4af37]" />
                  <h4 className="font-bold text-[#2c1810]">
                    খাবার ও প্রয়োজনীয় জিনিস
                  </h4>
                </div>
                <div className="space-y-3 text-sm text-[#2c1810]">
                  <div className="border-l-4 border-[#d4af37] pl-3 py-2 bg-amber-50/50 rounded-r-lg">
                    <p>
                      পাকেটে খাবার (বিস্কুট, চিড়া, মুড়ি, বিদিন কলসুল) টিউটরের
                      অনুমতিক্রমে দেওয়া যাবে
                    </p>
                  </div>
                  <div className="border-l-4 border-[#62ad25] pl-3 py-2 bg-green-50/50 rounded-r-lg">
                    <p>
                      প্রয়োজনীয় চাদর, কাথা ও অন্যান্য কাপড় টিউটরের মাধ্যমে
                      সরবরাহ করা যাবে
                    </p>
                  </div>
                  <div className="border-l-4 border-red-400 pl-3 py-2 bg-red-50/50 rounded-r-lg">
                    <p>
                      হাউজ সুপারের অনুমতি ছাড়া কোনো অতিরিক্ত নাস্তা দেওয়া যাবে
                      না
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>

          <NormalCard
            title="অর্থ সংক্রান্ত নিয়ম"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="w-5 h-5 text-[#8b6914]" />
                  <h4 className="font-bold text-[#2c1810]">
                    টাকা প্রদান পদ্ধতি
                  </h4>
                </div>
                <div className="space-y-3 text-sm text-[#2c1810]">
                  <div className="border-l-4 border-[#8b6914] pl-3 py-2 bg-orange-50/50 rounded-r-lg">
                    <p>
                      শিক্ষার্থীকে সময় মতো টাকা সরবরাহ না দিয়ে পরিচালক বা
                      শিক্ষিকার মাধ্যমে দিতে হবে
                    </p>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-3 py-2 bg-blue-50/50 rounded-r-lg">
                    <p>
                      একাডেমিক ছুটি হলে অভিভাবক শিক্ষার্থীকে বাসায় নিয়ে যেতে
                      পারবেন
                    </p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-3 py-2 bg-green-50/50 rounded-r-lg">
                    <p>
                      সকল লেনদেন অবশ্যই নিয়মতান্ত্রিক উপায়ে সম্পন্ন করতে হবে
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Important Notice */}
        <NoticeCard title="গুরুত্বপূর্ণ বিষয়সমূহ" type="warning">
          <div className="space-y-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-bold text-[#2c1810] mb-3">
                🏫 আবাসিক জীবনের মূলনীতি:
              </h4>
              <ul className="space-y-2 text-[#2c1810] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>নিয়মানুবর্তিতা ও শৃঙ্খলা বজায় রাখা বাধ্যতামূলক</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>পারস্পরিক সম্মান ও সহযোগিতার মনোভাব রাখতে হবে</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>ব্যক্তিগত স্বাস্থ্য ও পরিচ্ছন্নতা বজায় রাখতে হবে</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>হাউজ টিউটর ও কর্তৃপক্ষের নির্দেশনা মেনে চলতে হবে</span>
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

export default ResidentialPage;
