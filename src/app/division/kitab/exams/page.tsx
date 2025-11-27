import { Breadcrumb } from "@/components/ui/breadcrumb";
import { NormalCard } from "@/components/cards/NormalCard";
import { NoticeCard } from "@/components/cards/NoticeCard";
import React from "react";
import { BookOpen, Clock, Users, Star, Award, Target } from "lucide-react";
import FeeCard from "@/components/cards/FeeCard";

const ExamsPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "কিতাব বিভাগ", href: "/division/kitab" },
    { label: "পরীক্ষা", isActive: true },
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
  const nuraniLevels = [
    {
      level: "প্রাথমিক স্তর",
      description: "আরবী বর্ণমালা পরিচয় ও মাখরাজ শিক্ষা",
      duration: "২-৩ মাস",
      color: "bg-green-500",
    },
    {
      level: "মধ্যম স্তর",
      description: "হরকত ও তানভীনসহ পড়া",
      duration: "৩-৪ মাস",
      color: "bg-blue-500",
    },
    {
      level: "উন্নত স্তর",
      description: "কুরআন তিলাওয়াত ও তাজভীদ",
      duration: "৪-৫ মাস",
      color: "bg-purple-500",
    },
    {
      level: "চূড়ান্ত স্তর",
      description: "সম্পূর্ণ কুরআন শুদ্ধভাবে পড়া",
      duration: "৫-৬ মাস",
      color: "bg-orange-500",
    },
  ];

  const curriculum = [
    {
      subject: "নূরানী কায়দা",
      topics: ["আরবী বর্ণমালা", "হরকত পরিচয়", "মাখরাজ শিক্ষা"],
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      subject: "তাজভীদ",
      topics: ["মাদ্দ", "ওয়াকফ", "গুন্নাহ", "ইদগাম"],
      icon: <Star className="w-5 h-5" />,
    },
    {
      subject: "কুরআন তিলাওয়াত",
      topics: ["সূরা ফাতিহা", "ছোট সূরাসমূহ", "আয়াতুল কুরসী"],
      icon: <Award className="w-5 h-5" />,
    },
    {
      subject: "দোয়া ও আযকার",
      topics: ["দৈনিক দোয়া", "নামাজের দোয়া", "তাসবীহ তাহলীল"],
      icon: <Target className="w-5 h-5" />,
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
                পরীক্ষা
              </h1>
              <div className="h-1 bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-full mx-auto w-80"></div>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mt-6 leading-relaxed">
              কুরআন শিক্ষার প্রাথমিক ভিত্তি স্থাপনে নূরাণী পদ্ধতির বিশেষ
              ব্যবস্থাপনা
            </p>
          </div>

          {/* Introduction */}
          <div className="mb-12">
            <NormalCard
              title="পরীক্ষা"
              headerColor="green"
              patternIntensity="light"
            >
              <div className="space-y-6">
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-6">
                  <div className="grid lg:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <Star className="w-6 h-6 text-[#d4af37]" />
                        <h3 className="text-xl font-bold text-[#2c1810] dark:text-gray-100">
                          শিক্ষা পদ্ধতি
                        </h3>
                      </div>
                      <p className="text-[#2c1810] dark:text-gray-300 leading-relaxed mb-4">
                        নূরাণী পদ্ধতি একটি প্রমাণিত ও কার্যকর কুরআন শিক্ষা
                        পদ্ধতি। এই পদ্ধতিতে ছোট শিশুরা খুব সহজেই আরবী বর্ণমালা
                        শিখে কুরআন তিলাওয়াতে দক্ষতা অর্জন করতে পারে।
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-[#2c1810] dark:text-gray-300">
                            ধাপে ধাপে শিক্ষা পদ্ধতি
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-[#2c1810] dark:text-gray-300">
                            ব্যবহারিক ও সহজ পন্থা
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-[#2c1810] dark:text-gray-300">
                            দ্রুত ফলাফল প্রাপ্তি
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <Users className="w-6 h-6 text-[#62ad25]" />
                        <h3 className="text-xl font-bold text-[#2c1810] dark:text-gray-100">
                          লক্ষ্য ও উদ্দেশ্য
                        </h3>
                      </div>
                      <p className="text-[#2c1810] dark:text-gray-300 leading-relaxed mb-4">
                        প্রতিটি মুসলিম শিশুকে কুরআন মজীদ শুদ্ধভাবে তিলাওয়াত
                        করার যোগ্যতা প্রদান এবং ইসলামী জীবনযাত্রার প্রাথমিক
                        ভিত্তি স্থাপন করা।
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-[#2c1810] dark:text-gray-300">
                            শুদ্ধ উচ্চারণ শিক্ষা
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-[#2c1810] dark:text-gray-300">
                            তাজভীদের মূলনীতি
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-[#2c1810] dark:text-gray-300">
                            ইসলামী আদব-কায়দা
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
              title="শিক্ষার স্তরসমূহ"
              headerColor="green"
              patternIntensity="medium"
            >
              <div className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {nuraniLevels.map((level, index) => (
                    <div
                      key={index}
                      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-6 border-l-4 border-[#d4af37]"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-8 h-8 ${level.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}
                        >
                          {index + 1}
                        </div>
                        <h3 className="text-lg font-bold text-[#2c1810]">
                          {level.level}
                        </h3>
                      </div>
                      <p className="text-[#2c1810] dark:text-gray-300 mb-2">
                        {level.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#d4af37]" />
                        <span className="text-sm text-gray-600">
                          সময়কাল: {level.duration}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </NormalCard>
          </div>

          {/* Curriculum */}
          <div className="mb-12">
            <NormalCard
              title="পাঠ্যক্রম বিবরণ"
              headerColor="green"
              patternIntensity="light"
            >
              <div className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {curriculum.map((item, index) => (
                    <div
                      key={index}
                      className="bg-white/90 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-6"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-[#62ad25]/10 rounded-lg flex items-center justify-center text-[#62ad25]">
                          {item.icon}
                        </div>
                        <h3 className="text-lg font-bold text-[#2c1810] dark:text-gray-100">
                          {item.subject}
                        </h3>
                      </div>
                      <div className="space-y-2">
                        {item.topics.map((topic, topicIndex) => (
                          <div
                            key={topicIndex}
                            className="flex items-start gap-2"
                          >
                            <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-[#2c1810] dark:text-gray-300">
                              {topic}
                            </span>
                          </div>
                        ))}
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
              title="ক্লাসের সময়সূচি"
              headerColor="green"
              patternIntensity="medium"
            >
              <div className="space-y-6">
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-[#8b6914]" />
                      <h3 className="text-lg font-bold text-[#2c1810]">
                        সকালের ক্লাস
                      </h3>
                    </div>
                    <div className="space-y-2 text-[#2c1810]">
                      <p className="text-sm">
                        <strong>সময়:</strong> ৮:০০ - ১০:০০
                      </p>
                      <p className="text-sm">
                        <strong>বিষয়:</strong> নূরানী কায়দা
                      </p>
                      <p className="text-sm text-gray-600">
                        বর্ণ পরিচয় ও মাখরাজ
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-[#8b6914]" />
                      <h3 className="text-lg font-bold text-[#2c1810]">
                        দুপুরের ক্লাস
                      </h3>
                    </div>
                    <div className="space-y-2 text-[#2c1810]">
                      <p className="text-sm">
                        <strong>সময়:</strong> ২:০০ - ৪:০০
                      </p>
                      <p className="text-sm">
                        <strong>বিষয়:</strong> কুরআন তিলাওয়াত
                      </p>
                      <p className="text-sm text-gray-600">
                        সূরা ও আয়াত অনুশীলন
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-[#8b6914]" />
                      <h3 className="text-lg font-bold text-[#2c1810]">
                        বিকালের ক্লাস
                      </h3>
                    </div>
                    <div className="space-y-2 text-[#2c1810]">
                      <p className="text-sm">
                        <strong>সময়:</strong> ৫:০০ - ৬:০০
                      </p>
                      <p className="text-sm">
                        <strong>বিষয়:</strong> দোয়া ও আযকার
                      </p>
                      <p className="text-sm text-gray-600">
                        দৈনন্দিন দোয়াসমূহ
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </NormalCard>
          </div>
          {/* Exam Routine */}
          <div className="mb-12">
            <FeeCard
              title="পরীক্ষা সময়সূচি"
              feeData={ExtraYearlyFees}
              headerColor="green"
            />
          </div>
          {/* Important Guidelines */}
          <NoticeCard title="নূরানী মক্তবের নির্দেশিকা" type="info">
            <div className="space-y-3">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-bold text-[#2c1810] mb-3">
                  📚 শিক্ষার্থী ও অভিভাবকদের জন্য:
                </h4>
                <ul className="space-y-2 text-[#2c1810] text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#d4af37] font-bold">•</span>
                    <span>
                      নিয়মিত উপস্থিতি অত্যাবশ্যক - প্রতিদিন অনুশীলন প্রয়োজন
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d4af37] font-bold">•</span>
                    <span>
                      বাড়িতে দৈনিক ৩০ মিনিট অনুশীলনের জন্য অভিভাবকদের
                      তত্ত্বাবধান প্রয়োজন
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d4af37] font-bold">•</span>
                    <span>
                      প্রতি সপ্তাহে একবার অগ্রগতি মূল্যায়ন ও পরামর্শ প্রদান
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d4af37] font-bold">•</span>
                    <span>
                      সম্পূর্ণ কোর্স শেষে সনদপত্র প্রদান ও পরবর্তী ধাপের সুপারিশ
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

export default ExamsPage;
