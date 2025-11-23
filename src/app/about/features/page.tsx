import { Breadcrumb } from "@/components/ui/breadcrumb";
import { InteractiveCardWrapper } from "@/components/cards/InteractiveCardWrapper";
import { CheckCircle } from "lucide-react";
import React from "react";

const FeaturePage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "বৈশিষ্ট্য", isActive: true },
  ];

  const features = [
    "মাতৃস্নেহ ও ঘরোয়া পরিবেশে শিক্ষাদান",
    "শরীয়াহ সম্মত পর্দাভিত্তিক কোলাহলমুক্ত পরিবেশ",
    "অভ্যন্তরীন যাবতীয় মহিলা দ্বারা পরিচালিত",
    "অভিজ্ঞ মহিলা পরিচালক দ্বারা তত্ত্ববধায়নের ব্যবস্থা",
    "ইংরেজি, আরবী, বাংলা শিক্ষা ও সুন্দর হাতের লেখা",
    "অডিও-ভিডিও, কন্টেন্ট এর মাধ্যমে শিক্ষা ও পাঠদান",
    "নিয়ন্ত্রিত অনলাইন ইসলামিক কিডস কন্টেন্ট দর্শনের ব্যবস্থা",
    "শরীয়তসম্মত  সুস্থ বিনোদন, খেলাধুলা ও ভ্রমণ",
    "প্রাথমিক স্থাস্থ্য পরীক্ষা চিকিৎসা ও ঔষধের ব্যবস্থা",
    "ডেইলি ডায়েরী মেইনটেইনেন্স ও তথ্যবই সংরক্ষন",
    "মেধা বিকাশে কুইজ ও বিতর্ক প্রতিযোগিতার ব্যবস্থা",
    "বার্ষিক শিক্ষাসফর ও সাংস্কৃতিক অনুষ্ঠান",
    "মত বিনিময় সভা ও অভিভাবক সমাবেশ",
    "সাপ্তাহিক নসীহা ক্লাস ও আমল আখলাক শিক্ষা",
    "অভিজ্ঞ শিক্ষক-শিক্ষামন্ডলী দ্বারা শিক্ষাদান",
    "রাজশাহীর বিশিষ্ট ওলামায়েকেরাম দ্বারা পরিচালিত",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="">
        <Breadcrumb items={breadcrumbItems} />

        {/* Header Section */}
        <div className="text-center mb-6 pt-8">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
              বৈশিষ্ট্যসমূহ
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-32"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
            কাশফুল কুরআন মাদ্রাসায় আগামী শিক্ষাবর্ষ ভর্তির জন্য আবেদন করুন
          </p>
        </div>

        <div className="max-w-7xl mx-auto pb-12 space-y-5 px-4">
          {/* নগদীকুল বালিকা মাদ্রাসার বৈশিষ্ট্য Section */}
          <InteractiveCardWrapper>
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: `
                      radial-gradient(circle at 75% 25%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 25% 75%, rgba(244, 208, 63, 0.1) 0%, transparent 50%)
                    `,
                  }}
                />
              </div>

              {/* Decorative Wave Pattern */}
              <div className="absolute top-0 right-0 w-96 h-96 opacity-5">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fill="#d4af37"
                    d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.8C64.8,56.4,53.8,69,39.8,76.8C25.8,84.6,8.8,87.6,-7.2,87.2C-23.2,86.8,-38.4,82.9,-51.8,75.4C-65.2,67.9,-76.8,56.8,-83.6,43.2C-90.4,29.6,-92.4,13.8,-90.6,-1.4C-88.8,-16.6,-83.2,-31.2,-74.8,-43.8C-66.4,-56.4,-55.2,-67,-41.6,-73.6C-28,-80.2,-12,-82.8,2.4,-86.8C16.8,-90.8,30.6,-83.6,44.7,-76.4Z"
                    transform="translate(100 100)"
                  />
                </svg>
              </div>

              {/* Decorative Green Header */}
              <div className="mb-8 relative z-10">
                <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-lg px-6 py-4 inline-block">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    আমাদের বৈশিষ্ট্য
                  </h3>
                </div>
              </div>

              {/* Features List */}
              <div className="grid md:grid-cols-2 gap-4 relative z-10">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                    <p className="text-base md:text-lg text-slate-700 dark:text-gray-300 leading-relaxed">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </InteractiveCardWrapper>
        </div>
      </div>
    </div>
  );
};

export default FeaturePage;
