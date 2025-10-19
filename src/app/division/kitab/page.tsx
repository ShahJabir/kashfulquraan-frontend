import { Breadcrumb } from '@/components/ui/breadcrumb';
import { NormalCard } from '@/components/cards/NormalCard';
import { NoticeCard } from '@/components/cards/NoticeCard';
import React from 'react';
import { BookOpen, Clock, Users, Award, CheckCircle } from 'lucide-react';
import CommingSoon from '@/components/CommingSoon';

const KitabPage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'কিতাব বিভাগ', isActive : true},
  ];

  const generalRules = [
    "আমাদের দেশে বিভিন্ন ধরনের শিক্ষা প্রতিষ্ঠান থাকার পরেও মহাদয়া বানিয়া মাদ্রাসা শিক্ষা ক্ষেত্রে নতুন সম্ভাবনার দিগন্ত উদ্ঘাটন করতে রাজশাহী মহানগরীতে প্রতিষ্ঠিত আমাদের মাদ্রাসা।",
    "আমাদের দেশে ইসলামী শিক্ষার নতুন প্রজন্ম অনুপ্রাণী মাদ্রাসা শিক্ষা ক্ষেত্রে গতিশীল পরিবেশে গড়ে তোলা হয়েছে।",
    "যে সব শিক্ষার্থী জেনারেল বিভাগে পড়তে ইচ্ছুক তাদের জন্য আমাদের এই বিভাগের কর্মসূচি।"
  ];

  const studentRegulations = [
    "সকাল ৯টা হতে বিকেল ৩:৩০ টা পর্যন্ত ক্লাস চলবে। আবাসিক শিক্ষার্থীদের সকাল-সন্ধ্যা প্রাইভেট টিচার দিয়ে পাঠদান করানো হবে।",
    "দুপুরের খাবার অনাবাসিকদের পারিবারিকভাবে ব্যবস্থা করতে হবে, তবে ইচ্ছা হলে মাদ্রাসায় দুপুরের খাবারের চার্জ পরিশোধ করে খাওয়া যাবে।",
    "শিক্ষার্থীদের হিফজ বিভাগের সাথে সমন্বিত করতে হবে। আর বাকী সময় জেনারেল পাঠদান করানো হবে।",
    "ক্লাসের পড়া ক্লাসেই করানো ব্যবস্থা নেওয়া হবে। এখানে পাঠদান করানো হবে, আলাদাভাবে প্রাইভেট পড়তে হবে না।",
    "সম্পূর্ণ নিরাপদ, পর্যাপ্ত মনোরম পরিবেশে, শিক্ষা উপকরণ ব্যবহার করে পাঠদান করানো হবে।",
    "শিশুদের জন্য শিক্ষার্থীদের বিশেষ ব্যবস্থা সামনে এগিয়ে নিতে সুযোগ করে দেওয়া হবে।",
    "বিশেষ করে যে ছাত্র কুরআনের হাফেজ হতে চায় তার জন্য ইমামতির জন্য প্রতিদিন নামাজের বিষয় ব্যবস্থা থাকবে।",
    "কেউ যদি হিফজ বিভাগে পড়তে চায় তাহলে জেনারেল শিক্ষার্থী হিসেবে পাঠদানের ব্যবস্থা করা যাবে। সেক্ষেত্রে সেই শিক্ষার্থীকে আবাসিক হতে হবে।",
    "দিনের কাজ দিনেই করা এই স্লোগানে ব্যক্তিগত জীবন গঠন, সামাজিক ও পারিবারিক কার্যক্রম সম্পর্কে শিক্ষা প্রদান করা হবে।"
  ];


  const commingSoon = true;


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
      
      <div className="container mx-auto px-4 py-4 relative z-10">
        
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <h1 className="text-4xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
              জেনারেল/কিতাব বিভাগ
            </h1>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-80"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mt-6 leading-relaxed">
            আধুনিক ও ইসলামী শিক্ষার সমন্বয়ে পূর্ণাঙ্গ শিক্ষা ব্যবস্থাপনা
          </p>
        </div>

        {/* Introduction Section */}
        <div className="mb-12">
          <NormalCard
            title="জেনারেল বিভাগ পরিচিতি"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="w-6 h-6 text-[#62ad25]" />
                  <h3 className="text-xl font-bold text-[#2c1810]">শিক্ষা ব্যবস্থাপনার উদ্দেশ্য</h3>
                </div>
                <div className="space-y-4 text-[#2c1810] leading-relaxed">
                  {generalRules.map((rule, index) => (
                    <p key={index} className="text-sm md:text-base">
                      {rule}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Class Schedule & Information */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <NormalCard
            title="ক্লাসের সময়সূচি"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-[#d4af37]" />
                <h4 className="font-bold text-[#2c1810]">দৈনিক সময়সূচি</h4>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="space-y-3 text-sm text-[#2c1810]">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                    <p><strong>সকাল:</strong> ৯:০০ টা থেকে</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                    <p><strong>বিকাল:</strong> ৩:৩০ টা পর্যন্ত</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                    <p>আবাসিক শিক্ষার্থীদের সকাল-সন্ধ্যা অতিরিক্ত ক্লাস</p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>

          <NormalCard
            title="শিক্ষা ব্যবস্থাপনা"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-[#8b6914]" />
                <h4 className="font-bold text-[#2c1810]">শিক্ষা পদ্ধতি</h4>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="space-y-3 text-sm text-[#2c1810]">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p>হিফজ বিভাগের সাথে সমন্বিত পাঠদান</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p>ক্লাসের পড়া ক্লাসেই সম্পন্ন</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#8b6914] rounded-full mt-2 flex-shrink-0"></div>
                    <p>আধুনিক শিক্ষা উপকরণ ব্যবহার</p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>

          <NormalCard
            title="বিশেষ সুবিধা"
            headerColor="green"
            patternIntensity="medium"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-[#62ad25]" />
                <h4 className="font-bold text-[#2c1810]">অতিরিক্ত সেবা</h4>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="space-y-3 text-sm text-[#2c1810]">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                    <p>নিরাপদ ও মনোরম পরিবেশ</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                    <p>শিশুদের বিশেষ ব্যবস্থাপনা</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-[#62ad25] rounded-full mt-2 flex-shrink-0"></div>
                    <p>ব্যক্তিগত জীবন গঠনের শিক্ষা</p>
                  </div>
                </div>
              </div>
            </div>
          </NormalCard>
        </div>

        {/* Student Regulations */}
        <div className="mb-12">
          <NormalCard
            title="জেনারেল বিভাগের নিয়মাবলী"
            headerColor="green"
            patternIntensity="light"
          >
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle className="w-6 h-6 text-[#62ad25]" />
                  <h3 className="text-xl font-bold text-[#2c1810]">শিক্ষার্থীদের জন্য নির্দেশনা</h3>
                </div>
                <div className="space-y-4">
                  {studentRegulations.map((rule, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50/50 transition-colors duration-200">
                      <CheckCircle className="w-5 h-5 text-[#62ad25] mt-1 flex-shrink-0" />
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
        <NoticeCard title="গুরুত্বপূর্ণ তথ্য" type="warning">
          <div className="space-y-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-bold text-[#2c1810] mb-3">📚 জেনারেল বিভাগের মূলনীতি:</h4>
              <ul className="space-y-2 text-[#2c1810] text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>দিনের কাজ দিনেই করা - এই স্লোগানে ব্যক্তিগত জীবন গঠন</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>আধুনিক ও ইসলামী শিক্ষার সমন্বয়ে পূর্ণাঙ্গ শিক্ষা ব্যবস্থা</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>হিফজ ও জেনারেল শিক্ষার একযোগে সম্পাদন</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#d4af37] font-bold">•</span>
                  <span>নিরাপদ ও মানসম্মত শিক্ষা পরিবেশ নিশ্চিতকরণ</span>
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

export default KitabPage