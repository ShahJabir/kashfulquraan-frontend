import { Breadcrumb } from "@/components/ui/breadcrumb";
import { NoticeCard } from "@/components/cards/NoticeCard";
import { NormalCard } from "@/components/cards/NormalCard";
import React from "react";
import {
  BookOpen,
  GraduationCap,
  Clock,
  Users,
  CheckCircle,
} from "lucide-react";
import CommingSoon from "@/components/CommingSoon";

const NonResidentialPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "আবাসন", href: "/address" },
    { label: "অনাবাসিক", isActive: true },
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
            <h1 className="text-4xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
              হিফয-মজেত ও জেনারেল শিক্ষার্থীদের অনাবাসিক
            </h1>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-64"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mt-6 leading-relaxed">
            কাশফুল কুরআন মাদরাসায় অনাবাসিক শিক্ষার্থীদের ভর্তির জন্য বিস্তারিত
            তথ্য
          </p>
        </div>

        {/* Hifz-Qiraat Section */}
        <div className="mb-12">
          <NormalCard
            title="হিফয-মজেত ও জেনারেল শিক্ষার্থীদের অনাবাসিক"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              {/* Age Requirements */}
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-[#62ad25]" />
                  <h3 className="text-xl font-bold text-[#2c1810]">
                    বয়সের শর্তাবলী
                  </h3>
                </div>
                <div className="space-y-3 text-[#2c1810]">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-0.5 flex-shrink-0" />
                    <p>
                      সকলের ক্ষেত্রেই নামাজের পূর্ণ আখাম দশেল মনেই মাদরাসায়
                      হাজির হতে হবে। (৫-৭ টা)
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-0.5 flex-shrink-0" />
                    <p>
                      সকলের খাবার / নাশতা যথাসময়ে পৌঁছাতে হবে অথবা নিজ
                      দায়িত্বে ব্যবস্থা করতে হবে।
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-0.5 flex-shrink-0" />
                    <p>
                      জেনারেল ক্লাস ও হাফেজ ক্লাস শেষ করে দুপুরে বাসায় নিয়ে
                      যেতে পারবে।
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-0.5 flex-shrink-0" />
                    <p>
                      আবার বিকেল ৪টা হতে রাত ৯টা পর্যন্ত মাদরাসায় উপস্থিত থাকতে
                      হবে।
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-0.5 flex-shrink-0" />
                    <p>
                      সকাল বিকেল হালকা নাশতার ব্যবস্থা নিজ দায়িত্বে করে নিতে
                      হবে।
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-0.5 flex-shrink-0" />
                    <p>
                      মাদরাসা থেকে যেরে নিয়ে যাওয়া ও পৌঁছে দেয়ার দায়িত্ব
                      অভিভাবকেরই পালন করতে হবে।
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-0.5 flex-shrink-0" />
                    <p>অথবা নিজ দায়িত্বে যাতায়াত করতে হবে।</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-0.5 flex-shrink-0" />
                    <p>
                      প্রতিদিন উপস্থিতি নিশ্চিত করতে হবে এবং ফিসবিলিটি হাজিরা
                      দিতে হবে।
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Detailed Requirements Section */}
        <div className="mb-12">
          <NormalCard
            title="হিফয-মজেত ও জেনারেল শিক্ষার্থীদের অনাবাসিক"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="w-6 h-6 text-[#d4af37]" />
                  <h3 className="text-xl font-bold text-[#2c1810]">
                    বিস্তারিত নির্দেশনা
                  </h3>
                </div>
                <div className="space-y-4 text-[#2c1810]">
                  <div className="border-l-4 border-[#d4af37] pl-4 py-2 bg-amber-50/50 rounded-r-lg">
                    <p className="font-semibold text-[#8b6914]">
                      ► সকালের নামাজের পূর্ণ আখাম দশেল মনেই মাদরাসায় হাজির হতে
                      হবে। (৫-৭ টা)
                    </p>
                  </div>
                  <div className="border-l-4 border-[#62ad25] pl-4 py-2 bg-green-50/50 rounded-r-lg">
                    <p className="font-semibold text-[#15b300]">
                      ► সকালের খাবার / নাশতা যথাসময়ে পৌঁছাতে হবে অথবা নিজ
                      দায়িত্বে ব্যবস্থা করতে হবে।
                    </p>
                  </div>
                  <div className="border-l-4 border-[#d4af37] pl-4 py-2 bg-amber-50/50 rounded-r-lg">
                    <p className="font-semibold text-[#8b6914]">
                      ► জেনারেল ক্লাস ও হাফেজ ক্লাস শেষ করে দুপুরে বাসায় নিয়ে
                      যেতে পারবে।
                    </p>
                  </div>
                  <div className="border-l-4 border-[#62ad25] pl-4 py-2 bg-green-50/50 rounded-r-lg">
                    <p className="font-semibold text-[#15b300]">
                      ► আবার বিকেল ৪টা হতে রাত ৯টা পর্যন্ত মাদরাসায় উপস্থিত
                      থাকতে হবে।
                    </p>
                  </div>
                  <div className="border-l-4 border-[#d4af37] pl-4 py-2 bg-amber-50/50 rounded-r-lg">
                    <p className="font-semibold text-[#8b6914]">
                      ► সকাল বিকেল হালকা নাশতার ব্যবস্থা নিজ দায়িত্বে করে নিতে
                      হবে।
                    </p>
                  </div>
                  <div className="border-l-4 border-[#62ad25] pl-4 py-2 bg-green-50/50 rounded-r-lg">
                    <p className="font-semibold text-[#15b300]">
                      ► মাদরাসা থেকে যেরে নিয়ে যাওয়া ও পৌঁছে দেয়ার দায়িত্ব
                      অভিভাবকেরই পালন করতে হবে। অথবা নিজ দায়িত্বে যাতায়াত করতে
                      হবে।
                    </p>
                  </div>
                  <div className="border-l-4 border-[#d4af37] pl-4 py-2 bg-amber-50/50 rounded-r-lg">
                    <p className="font-semibold text-[#8b6914]">
                      ► প্রতিদিন উপস্থিতি নিশ্চিত করতে হবে এবং ফিসবিলিটি হাজিরা
                      দিতে হবে।
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Class Schedule */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <NormalCard
            title="দৈনিক রুটিন"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-5 h-5 text-[#62ad25]" />
                  <h4 className="font-bold text-[#2c1810]">সকালের সময়সূচী</h4>
                </div>
                <div className="space-y-2 text-sm text-[#2c1810]">
                  <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                    <span className="font-semibold">ফজরের নামাজ</span>
                    <span className="bg-[#62ad25] text-white px-2 py-1 rounded text-xs">
                      ৫:০০ - ৭:০০
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                    <span>নাশতা ও বিশ্রাম</span>
                    <span className="bg-blue-500 text-white px-2 py-1 rounded text-xs">
                      ৭:০০ - ৮:০০
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-amber-50 rounded">
                    <span>জেনারেল ক্লাস</span>
                    <span className="bg-amber-500 text-white px-2 py-1 rounded text-xs">
                      ৮:০০ - ১২:০০
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-5 h-5 text-[#d4af37]" />
                  <h4 className="font-bold text-[#2c1810]">বিকালের সময়সূচী</h4>
                </div>
                <div className="space-y-2 text-sm text-[#2c1810]">
                  <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                    <span className="font-semibold">হিফজ ক্লাস</span>
                    <span className="bg-orange-500 text-white px-2 py-1 rounded text-xs">
                      ১৬:০০ - ২১:০০
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                    <span>মাগরিব ও ইশার নামাজ</span>
                    <span className="bg-purple-500 text-white px-2 py-1 rounded text-xs">
                      অন্তর্ভুক্ত
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>

          <NormalCard
            title="অভিভাবকদের দায়িত্ব"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <GraduationCap className="w-5 h-5 text-[#8b6914]" />
                  <h4 className="font-bold text-[#2c1810]">
                    গুরুত্বপূর্ণ দায়িত্বসমূহ
                  </h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-[#2c1810]">
                      নিয়মিত খাবার ও নাশতার ব্যবস্থা
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-[#2c1810]">
                      যাতায়াতের নিরাপদ ব্যবস্থা
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-[#2c1810]">
                      নিয়মিত উপস্থিতি নিশ্চিতকরণ
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-[#2c1810]">
                      মাদরাসার নিয়ম-কানুন মেনে চলা
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-[#2c1810]">
                      শিক্ষার্থীর অগ্রগতি তদারকি
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Important Notice */}
        <NoticeCard title="বিশেষ নির্দেশনা" type="warning">
          <div className="space-y-3">
            <p className="font-semibold text-gray-800 dark:text-gray-200">
              🕌 অনাবাসিক শিক্ষার্থীদের জন্য বিশেষ নিয়মাবলী:
            </p>
            <ul className="space-y-2 text-gray-800 dark:text-gray-200">
              <li>• প্রতিদিন নির্ধারিত সময়ে উপস্থিত থাকা বাধ্যতামূলক</li>
              <li>• কোন কারণে অনুপস্থিত থাকলে পূর্বে অনুমতি নিতে হবে</li>
              <li>• মাদরাসার পোশাক বিধি অনুসরণ করতে হবে</li>
              <li>
                • পরীক্ষার সময় অতিরিক্ত প্রস্তুতির জন্য সময় বৃদ্ধি হতে পারে
              </li>
              <li>• অভিভাবক-শিক্ষক সভায় নিয়মিত অংশগ্রহণ প্রয়োজন</li>
            </ul>
          </div>
        </NoticeCard>

      </div>
    </div>
    </div>
  );
};

export default NonResidentialPage;
