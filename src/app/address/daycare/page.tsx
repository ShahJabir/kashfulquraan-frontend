import { Breadcrumb } from "@/components/ui/breadcrumb";
import { NoticeCard } from "@/components/cards/NoticeCard";
import { NormalCard } from "@/components/cards/NormalCard";
import React from "react";
import { Utensils, Home, BookOpen, GraduationCap, Users, CheckCircle, Moon, Sun } from "lucide-react";
import CommingSoon from "@/components/CommingSoon";

const DayCarePage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "আবাসন", href: "/address" },
    { label: "ডে-কেয়ার", isActive: true },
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
              হিফয-মজেত ও জেনারেল শিক্ষার্থীদের ডে-কেয়ার
            </h1>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-72"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-6 leading-relaxed">
            সকাল ৬টা হতে রাত ৯টা পর্যন্ত - সম্পূর্ণ দিনব্যাপী শিক্ষা ও যত্নের ব্যবস্থা
          </p>
        </div>

        {/* Main Day-Care Information */}
        <div className="mb-12">
          <NormalCard
            title="হিফয-মজেত ও জেনারেল শিক্ষার্থীদের ডে-কেয়ার (সকাল ৬টা হতে রাত ৯টা পর্যন্ত)"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Home className="w-6 h-6 text-[#62ad25]" />
                  <h3 className="text-xl font-bold text-[#2c1810]">সম্পূর্ণ দিনব্যাপী যত্ন ও শিক্ষা</h3>
                </div>
                <div className="space-y-4 text-[#2c1810]">
                  <div className="bg-green-50/80 border-l-4 border-[#62ad25] pl-4 py-3 rounded-r-lg">
                    <p className="leading-relaxed">
                      শিক্ষার্থীদের কার্যকর মান উন্নয়নের লক্ষ্যে বাসায় অধ্যায়ে অনুকরণীয় অথবা রাত অতিবাহকরণ 
                      যারা তাদের প্রিয় সন্তানদের উপযুক্ত তত্ত্বাবধানে সমর্থ-সুপরেট পান না তাদের জন্য রয়েছে 
                      (ডে-কেয়ার) ব্যবস্থা। প্রতিটিয়ানের সকাল ৬টা থেকে শুরু করে বিশেষ ক্লাস পর্যন্ত (সন্ধ্যেট রাত ৯টা) 
                      ডে-কেয়ার শিক্ষার্থীদের দক্ষ শিক্ষকমন্ডলী তত্ত্বাবধানে ক্যাম্পাসে অবস্থান করতে হয়।
                    </p>
                  </div>
                  <div className="bg-blue-50/80 border-l-4 border-blue-500 pl-4 py-3 rounded-r-lg">
                    <p className="leading-relaxed">
                      নিয়মিত একাডেমিক ক্লাস শেষে সেশনাল বিষয়ভিত্তিক ক্লাস, ক্লান্তির পড়া অনুশীলন, প্রতিদিনের ক্লাসের 
                      পাঠপ্রভৃতি সম্পূরণ, ভাষা শিক্ষা, সাংস্কৃতিক কার্যক্রম, প্রযোজনীয় খেলাধুলা, বিভিন্ন প্রোগ্রাম 
                      দেশী, ভেতরিক ও উভয় আচার-ব্যবহার শিক্ষা ইত্যাদি কার্যক্রমের মাধ্যমে তাদের কার্যকর মান 
                      উন্নয়নে সহায়ক।
                    </p>
                  </div>
                  <div className="bg-amber-50/80 border-l-4 border-[#d4af37] pl-4 py-3 rounded-r-lg">
                    <p className="leading-relaxed">
                      তাদের জন্য দুপুরের খাবার, সকাল-বিকেল স্বাস্থ্যকর উপরি নামাজ 
                      এবং প্রযোজনীয় খুব ও বিনোদনের ব্যবস্থা রয়েছে। নির্ধারিত ক্লাসের নিচের শিক্ষার্থীকে ডে-কেয়ার 
                      হিসেবে গ্রহণ করা হয় না। ডে-কেয়ার শিক্ষার্থীদের পর্যবেক্ষণকারী টিমের প্রতিবেদনের আলোকে 
                      শিক্ষার্থী ও অভিভাবকদের সাথে সমন্বয় করে শিক্ষার্থীর মান উন্নয়নে যথাযথ ব্যবস্থা গ্রহণে।
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Detailed Schedule */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <NormalCard
            title="দৈনিক কার্যসূচী"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Sun className="w-5 h-5 text-[#d4af37]" />
                  <h4 className="font-bold text-[#2c1810]">সকালের কার্যক্রম</h4>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border-l-4 border-[#62ad25]">
                    <span className="font-semibold text-[#2c1810]">ফজরের নামাজ ও তিলাওয়াত</span>
                    <span className="bg-[#62ad25] text-white px-3 py-1 rounded-full text-xs font-medium">৬:০০ - ৭:৩০</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border-l-4 border-blue-500">
                    <span className="text-[#2c1810]">নাশতা ও ব্যক্তিগত কাজ</span>
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium">৭:৩০ - ৮:০০</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg border-l-4 border-[#d4af37]">
                    <span className="text-[#2c1810]">হিফজ ক্লাস</span>
                    <span className="bg-[#d4af37] text-white px-3 py-1 rounded-full text-xs font-medium">৮:০০ - ১২:০০</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border-l-4 border-orange-500">
                    <span className="text-[#2c1810]">জোহরের নামাজ ও দুপুরের খাবার</span>
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium">১২:০০ - ১৩:০০</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Moon className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-bold text-[#2c1810]">বিকাল ও সন্ধ্যার কার্যক্রম</h4>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border-l-4 border-purple-500">
                    <span className="text-[#2c1810]">বিশ্রাম ও খেলাধুলা</span>
                    <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium">১৩:০০ - ১৪:০০</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-teal-50 to-teal-100 rounded-lg border-l-4 border-teal-500">
                    <span className="text-[#2c1810]">জেনারেল একাডেমিক ক্লাস</span>
                    <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-xs font-medium">১৪:০০ - ১৭:০০</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-rose-50 to-rose-100 rounded-lg border-l-4 border-rose-500">
                    <span className="text-[#2c1810]">মাগরিব নামাজ ও বিকালের নাশতা</span>
                    <span className="bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-medium">১৭:০০ - ১৮:০০</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-lg border-l-4 border-indigo-500">
                    <span className="font-semibold text-[#2c1810]">ইশার নামাজ ও অধ্যয়ন</span>
                    <span className="bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-medium">১৮:০০ - ২১:০০</span>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>

          <NormalCard
            title="বিশেষ সুবিধাসমূহ"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Utensils className="w-5 h-5 text-[#8b6914]" />
                  <h4 className="font-bold text-[#2c1810]">খাবারের ব্যবস্থা</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-[#62ad25] flex-shrink-0" />
                    <span className="text-sm text-[#2c1810]">সকালের নাশতা</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <span className="text-sm text-[#2c1810]">পুষ্টিকর দুপুরের খাবার</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    <span className="text-sm text-[#2c1810]">বিকালের স্বাস্থ্যকর নাশতা</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-purple-500 flex-shrink-0" />
                    <span className="text-sm text-[#2c1810]">বিশুদ্ধ পানীয় জল</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="w-5 h-5 text-[#8b6914]" />
                  <h4 className="font-bold text-[#2c1810]">শিক্ষা কার্যক্রম</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-[#62ad25] flex-shrink-0" />
                    <span className="text-sm text-[#2c1810]">হিফজুল কুরআন</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <span className="text-sm text-[#2c1810]">একাডেমিক পড়াশোনা</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-amber-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                    <span className="text-sm text-[#2c1810]">আরবি ভাষা শিক্ষা</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-teal-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-teal-500 flex-shrink-0" />
                    <span className="text-sm text-[#2c1810]">ইসলামী আদব-কায়দা</span>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Detailed Requirements Section */}
        <div className="mb-12">
          <NormalCard
            title="ডে-কেয়ার প্রোগ্রামের বিশেষত্ব"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="w-6 h-6 text-[#62ad25]" />
                      <h3 className="text-lg font-bold text-[#2c1810]">তত্ত্বাবধান ব্যবস্থা</h3>
                    </div>
                    <div className="space-y-3 text-sm text-[#2c1810]">
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                        <p>দক্ষ শিক্ষকমন্ডলীর তত্ত্বাবধান</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                        <p>২৪/৭ নিরাপত্তা ব্যবস্থা</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                        <p>নিয়মিত অভিভাবক যোগাযোগ</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                        <p>মেডিকেল সহায়তা সুবিধা</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <GraduationCap className="w-6 h-6 text-[#d4af37]" />
                      <h3 className="text-lg font-bold text-[#2c1810]">শিক্ষা কার্যক্রম</h3>
                    </div>
                    <div className="space-y-3 text-sm text-[#2c1810]">
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                        <p>একাডেমিক ক্লাস সমাপনী</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                        <p>বিষয়ভিত্তিক অতিরিক্ত ক্লাস</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                        <p>হোমওয়ার্ক সম্পূরণ</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                        <p>সাংস্কৃতিক কার্যক্রম</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Special Instructions */}
        <NoticeCard title="ডে-কেয়ার ভর্তির শর্তাবলী" type="warning">
          <div className="space-y-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-bold text-[#2c1810] mb-3">🏫 ভর্তির যোগ্যতা ও শর্তাবলী:</h4>
              <ul className="space-y-2 text-[#2c1810] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>নির্ধারিত ক্লাসের নিচের শিক্ষার্থীকে ডে-কেয়ার হিসেবে গ্রহণ করা হয় না</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>শিক্ষার্থীর বয়স ও শিক্ষাগত যোগ্যতা যাচাই করা হবে</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>নিয়মিত উপস্থিতি ও মানসিক প্রস্তুতি আবশ্যক</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>অভিভাবকদের সাথে নিয়মিত যোগাযোগ রক্ষা করতে হবে</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-bold text-[#2c1810] mb-3">⏰ সময়সূচী মেনে চলার নিয়ম:</h4>
              <ul className="space-y-2 text-[#2c1810] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#62ad25] font-bold">•</span>
                  <span>সকাল ৬টার মধ্যে মাদরাসায় পৌঁছাতে হবে</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#62ad25] font-bold">•</span>
                  <span>রাত ৯টা পর্যন্ত মাদরাসায় অবস্থান করতে হবে</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#62ad25] font-bold">•</span>
                  <span>কোন কারণে অনুপস্থিত থাকলে পূর্বে অনুমতি নিতে হবে</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#62ad25] font-bold">•</span>
                  <span>নামাজের সময় উপস্থিতি বাধ্যতামূলক</span>
                </li>
              </ul>
            </div>
          </div>
        </NoticeCard>

        {/* Monitoring System */}
        <NormalCard
          title="পর্যবেক্ষণ ও মূল্যায়ন ব্যবস্থা"
          headerColor="green"
          patternIntensity="light"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4">
              <h4 className="text-lg font-semibold text-[#2c1810] mb-3">📊 নিয়মিত মূল্যায়ন</h4>
              <div className="space-y-2 text-sm text-[#2c1810]">
                <p>• পর্যবেক্ষণকারী টিমের নিয়মিত প্রতিবেদন</p>
                <p>• শিক্ষার্থীর অগ্রগতি ট্র্যাকিং</p>
                <p>• মাসিক অভিভাবক সভা</p>
                <p>• ব্যক্তিগত উন্নতির পরিকল্পনা</p>
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4">
              <h4 className="text-lg font-semibold text-[#2c1810] mb-3">🤝 সমন্বয় ব্যবস্থা</h4>
              <div className="space-y-2 text-sm text-[#2c1810]">
                <p>• শিক্ষার্থী ও অভিভাবকদের সাথে নিয়মিত সমন্বয়</p>
                <p>• শিক্ষার্থীর মান উন্নয়নে যথাযথ ব্যবস্থা</p>
                <p>• ব্যক্তিগত সমস্যা সমাধানে সহায়তা</p>
                <p>• শিক্ষা পরিকল্পনা সমন্বয়</p>
              </div>
            </div>
          </div>
        </NormalCard>
      </div>
    </div>
    </div>
  );
};

export default DayCarePage;