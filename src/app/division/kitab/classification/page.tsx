import { Breadcrumb } from "@/components/ui/breadcrumb";
import { NormalCard } from "@/components/cards/NormalCard";
import { NoticeCard } from "@/components/cards/NoticeCard";
import React from "react";
import { BookOpen, GraduationCap, Users } from "lucide-react";
import CommingSoon from "@/components/CommingSoon";

const ClassificationPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "কিতাব বিভাগ", href: "/division/kitab" },
    { label: "শ্রেণীবিন্যাস ও তথ্য", isActive: true },
  ];

  const classificationData = [
    { name: "দ্বিতীয় শ্রেণি", 
      years: "৭ বছর+", 
      color: "bg-red-500 text-white" 
    },
    { name: "তৃতীয় শ্রেণী", 
      years: "৮ বছর+", 
      color: "bg-red-600 text-white" 
    },
    { name: "চতুর্থ শ্রেণী", 
      years: "৯ বছর+", 
      color: "bg-red-700 text-white" 
    },
    {
      name: "পঞ্চম শ্রেণী",
      years: "১০ বছর+",
      color: "bg-purple-500 text-white",
    },
    {
      name: "ষষ্ঠ শ্রেণী",
      years: "১১ বছর+",
      color: "bg-purple-600 text-white",
    },
    {
      name: "সপ্তম শ্রেণী",
      years: "১২ বছর+",
      color: "bg-purple-700 text-white",
    },
    { name: "অষ্টম শ্রেণী", 
      years: "১৩ বছর+", 
      color: "bg-blue-500 text-white" 
    },
    { name: "মক্তব শ্রেণি", 
      years: "যে কোনো", 
      color: "bg-blue-600 text-white" 
    },
    { name: "হিফজ শ্রেণী", 
      years: "যে কোনো", 
      color: "bg-blue-700 text-white" 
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
              জেনারেল পাঠদানের শ্রেণীবিন্যাস ও তথ্য
            </h1>
            <div className="h-1 bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-full mx-auto w-96"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mt-6 leading-relaxed">
            বয়স অনুযায়ী শ্রেণী বিন্যাস চার্ট আছে
          </p>
        </div>

        {/* Main Classification Card */}
        <div className="mb-12">
          <NormalCard
            title="বয়স অনুযায়ী শ্রেণী বিন্যাস চার্ট আছে"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-8">
              {/* Classification Grid */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-lg">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
    {classificationData.map((item, index) => (
      <div
        key={index}
        className={`${item.color} rounded-xl px-6 py-4 flex items-center justify-between shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer`}
      >
        <div className="flex items-center gap-3">
          <BookOpen className="w-5 h-5 flex-shrink-0" />
          <span className="font-bold text-lg">
            {item.name}
          </span>
        </div>
        <span className="bg-white/30 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-bold whitespace-nowrap ml-2">
          {item.years}
        </span>
      </div>
    ))}
  </div>
</div>

              {/* Additional Information */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="w-6 h-6 text-[#62ad25]" />
                    <h3 className="text-xl font-bold text-[#2c1810]">
                      শ্রেণী বিভাগের বৈশিষ্ট্য
                    </h3>
                  </div>
                  <div className="space-y-3 text-[#2c1810]">
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                      <p>বয়স অনুযায়ী শ্রেণী বিন্যাস</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                      <p>প্রতিটি শ্রেণীর জন্য উপযুক্ত পাঠ্যক্রম</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                      <p>শিক্ষার্থীদের মানসিক বিকাশ অনুযায়ী</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                      <p>ধারাবাহিক শিক্ষা পদ্ধতি</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-6 h-6 text-[#d4af37]" />
                    <h3 className="text-xl font-bold text-[#2c1810]">
                      বিশেষ সুবিধাসমূহ
                    </h3>
                  </div>
                  <div className="space-y-3 text-[#2c1810]">
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                      <p>অভিজ্ঞ শিক্ষকমণ্ডলী দ্বারা পাঠদান</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                      <p>ছোট ক্লাস সাইজ ও ব্যক্তিগত মনোযোগ</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                      <p>নিয়মিত মূল্যায়ন ও প্রগতি রিপোর্ট</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                      <p>ইসলামী পরিবেশে আধুনিক শিক্ষা</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Important Notice */}
        <NoticeCard title="গুরুত্বপূর্ণ তথ্য" type="info">
          <div className="space-y-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-bold text-[#2c1810] mb-3">
                📚 ভর্তির শর্তাবলী:
              </h4>
              <ul className="space-y-2 text-[#2c1810] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold">•</span>
                  <span>
                    বিঃদ্রঃ কুরআন হিফজ এর পাশাপাশি জেনারেল পাঠদান চালান থাকায়
                    বয়সের কমানো দেওয়ায় নয়।
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold">•</span>
                  <span>
                    প্রতিটি শ্রেণীতে ভর্তির জন্য নির্দিষ্ট বয়সের সীমা রয়েছে
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold">•</span>
                  <span>হিফজ ও নবম শ্রেণীতে সীমিত আসন (৫ কোটা)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2563eb] font-bold">•</span>
                  <span>ভর্তির আগে অভিভাবকদের সাথে সাক্ষাৎকার বাধ্যতামূলক</span>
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

export default ClassificationPage;
