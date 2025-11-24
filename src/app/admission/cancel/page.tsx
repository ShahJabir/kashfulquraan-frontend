import { Breadcrumb } from "@/components/ui/breadcrumb";
import { InteractiveCardWrapper } from "@/components/cards/InteractiveCardWrapper";
import { CheckCircle } from "lucide-react";
import React from "react";

const AdmissionCancelPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "ভর্তি বাতিল ", isActive: true },
  ];

  const admissionCancelRules = [
    "শিক্ষাবর্ষ জানুয়ারী থেকে ডিসেম্বর হওয়ায় ডিসেম্বর পূর্বে কোন ভর্তি বাতিল করা যাবে না। কোন কারণে যদি বাতিল করতেই হয় তাহলে ডিসেম্বর পর্যন্ত মাসিক যাবতীয় পাওনাদি পরিশোধ করতে হবে।",
    "কোন শিক্ষার্থীর ভর্তি বাতিল করাতে হলে কমপক্ষে একমাস পূর্বে যথাযথ কারণ উল্লেখ পূর্বক লিখিত আবেদন করতে হবে । শ্রেণিশিক্ষিকা ও প্রধান শিক্ষিকা একমত হলে চেয়ারম্যান বরাবরে মতামতের জন্য পাঠাবেন । চেয়ারম্যান স্যার অনুমোদন দিলে তারপর কার্যকর হবে।",
    "ভর্তি বাতিল না করে যদি কোন শিক্ষার্থী অনুপস্থিত থাকে তবে তার যাবতীয় পাওনাদি + জরিমানা প্রদান করে তারপর বিধিমত ভর্তি বাতিল করাতে হবে। বিশেষ করে আবাসিক + ডে কোয়ার শিক্ষার্থীদের অবশ্যই কর্তৃপক্ষকে অবগত করার পর অন্যত্র ব্যবস্থা নিতে পারবে।",
    "ভর্তি বাতিলের পর পূনরায় ভর্তি হতে চাইলে নতুন নিয়মে যাবতীয় ফী প্রদান করে ভর্তি করাতে হবে।",
    "ভর্তি বাতিল করার পর যাবতীয় পাওনাদি পরিশোধ করে শিক্ষার্থী তার আবাসিক আসবাবপত্র নিয়ে যেতে পারবেন।",
    "শিক্ষার্থীর শিক্ষাজীবনের দিকে খেয়াল করে শিক্ষাবর্ষ পূরণের পর ভর্তি বাতিলের আবেদন মঞ্জুর করা হবে । আর যারা হিফয সবক শেষ করবে তাদের কমপক্ষে ৩ খতম শুনানীর পর ভর্তি বাতিলের অনুমোদন দেয়া হবে ।",
    "ভর্তি বাতিল ও ছাড়পত্র গ্রহনের জন্য মাদরাসাতে ১০০০/= টাকা ফী জমা দিতে হবে ।",
    "কোন কারনে ভর্তি বাতিল অনুমোদন হলেও প্রদেয় কোন অর্থ ফেরত প্রদান করা হয় না। এইব্যাপারে কোন রকম তদবীর নিষ্প্রয়োজন।",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="">
        <Breadcrumb items={breadcrumbItems} />

        {/* Header Section */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
              ভর্তি বাতিল
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-32"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
            ভর্তি বাতিলের নিয়ম ও শর্তাবলী
          </p>
        </div>

        <div className="max-w-7xl mx-auto pb-12 px-4">
          {/* Admission Cancel Rules Section */}
          <InteractiveCardWrapper>
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: `
                      radial-gradient(circle at 25% 25%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 75% 75%, rgba(244, 208, 63, 0.1) 0%, transparent 50%)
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

              {/* Header */}
              <div className="mb-8 relative z-10">
                <div className="bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-lg px-6 py-4 inline-block">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    ভর্তি বাতিল সংক্রান্ত
                  </h3>
                </div>
              </div>

              {/* Rules List */}
              <div className="space-y-6 relative z-10">
                {admissionCancelRules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                    <p className="text-base md:text-lg text-slate-700 dark:text-gray-300 leading-relaxed">
                      {rule}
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

export default AdmissionCancelPage;
