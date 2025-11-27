import { NormalCard } from "@/components/cards/NormalCard";
import CommingSoon from "@/components/CommingSoon";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CheckCircle } from "lucide-react";
import React from "react";

const RulesPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "কিতাব বিভাগ", href: "/division/kitab" },
    { label: "নিয়মাবলী", isActive: true },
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
    "দিনের কাজ দিনেই করা এই স্লোগানে ব্যক্তিগত জীবন গঠন, সামাজিক ও পারিবারিক কার্যক্রম সম্পর্কে শিক্ষা প্রদান করা হবে।",
  ];

  return (
    <div className="dark:bg-gray-800 min-h-screen ">
      <div>
        <Breadcrumb items={breadcrumbItems} />
      </div>
      {/* Student Regulations */}
      <div className="mb-12 container mx-auto px-4 py-4 relative z-10">
        <NormalCard
          title="জেনারেল বিভাগের নিয়মাবলী"
          headerColor="green"
          patternIntensity="light"
        >
          <div className="space-y-6">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle className="w-6 h-6 text-[#62ad25]" />
                <h3 className="text-xl font-bold text-[#2c1810] dark:text-gray-100">
                  শিক্ষার্থীদের জন্য নির্দেশনা
                </h3>
              </div>
              <div className="space-y-4">
                {studentRegulations.map((rule, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50/50 dark:hover:bg-gray-700/50 transition-colors duration-200"
                  >
                    <CheckCircle className="w-5 h-5 text-[#62ad25] mt-1 flex-shrink-0" />
                    <p className="text-[#2c1810] dark:text-gray-300 leading-relaxed text-sm md:text-base">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </NormalCard>
      </div>
    </div>
  );
};

export default RulesPage;
