import { Breadcrumb } from "@/components/ui/breadcrumb";
import { InteractiveCardWrapper } from "@/components/cards/InteractiveCardWrapper";
import { CheckCircle, Phone } from "lucide-react";
import React from "react";

const AdmissionRulesPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "ভর্তি সংক্রান্ত নিয়মাবলী", isActive: true },
  ];

  const admissionRules = [
    "সেশন শুরুর আগের বছর অক্টোবর মাস থেকে ভর্তি ফরম সংগ্রহ করা যাবে। অনলাইন বা অফলাইন ভর্তি ফরম সংগ্রহ করার সুযোগ রয়েছে। আমাদের ওয়েবসাইট থেকে সকল তথ্য পাওয়া যাবে। ",
    "ভর্তিচ্ছুদের ভর্তি পরীক্ষায় (মৌখিক/লিখিত) অংশগ্রহণ করতে হবে। উত্তীর্ণদের কাঙ্ক্ষিত শ্রেণীতে অনলাইন/অফলাইনে নির্ধারিত ফি দিয়ে ভর্তি সম্পন্ন করতে হবে। অনুত্তীর্ণদের পৃথক পরীক্ষার মাধ্যমে অর্জিত ফলাফল অনুযায়ী ভর্তিযোগ্য শ্রেণিতে ভর্তি করা যাবে। ",
    "শিক্ষাবর্ষ জানুয়ারী টু ডিসেম্বর। সেহেতু অক্টোবর থেকে ফেব্রুয়ারী পর্যন্ত ভর্তি কার্যক্রম চলমান থাকবে। এর আগে/পরে ভর্তি করালে অভিভাবকগণকে দায়ভার বহন করতে হবে।",
    "মাদরাসার ইউনিফর্ম, আইডি কার্ড, পাঠ্যবই, প্রয়োজনীয় কলম-খাতাপত্র, নির্দেশিকা, ডায়েরী, তথ্যবই, নুরানী কায়দা, কুরআন ও তাজবীদের বই ভর্তির পর ১০ দিনের মধ্যেই সরবরাহ করতে হবে।",
    "ট্রাঙ্কের মাপ : ২৭ x ১১ ইঞ্চি অথবা ওয়ার ড্রোপ: ১৭ x ১৮ ইঞ্চি হতে হবে। এর চেয়ে বড় হলে তা গ্রহণযোগ্য হবেনা।",
  ];

  const applicationProcess = [
    "ভর্তির জন্য ছাত্র ছাত্রী ও অভিভাবকের সদ্য তোলা পাসপোর্ট সাইজের ২ কপি রঙিন ছবি",
    "শিক্ষার্থীদের জন্মনিবন্ধনের ফটোকপি অভিভাবক (পিতা ও মাতা)-এর আইডির ফটোকপি",
    "পূর্ব প্রতিষ্ঠানের ছাড়পত্রের কপি অথবা প্রত্যায়ন পত্র জমা দিতে হবে ।",
    "রক্তের গ্রুপ ও কোন জটিল রোগ আছে কি? ডাক্তারের সনদ সংযুক্ত করতে হবে ।",
  ];

  const additionalRules = [
    "আবাসিক সকল শিক্ষার্থীকে চমতি মাসের ১০ তারিখের মধ্যে বেতন / পাওনা পরিশোধ করতে হবে। অন্যথায় জরিমানাসহ ২৫ তারিখের মধ্যে পরিশোধ করতে হবে।",
    "মাদরাসায় সকল নিয়ম যথাযথভাবে মান্য করে চলতে হবে।",
    "মাদরাসায় সকল সম্পদ রক্ষণাবেক্ষণে সচেষ্ট থাকতে হবে।",
  ];

  const phoneNumbers = [
    "০১৩২১ ৬৩৪ ৫৩২",
    "০১৩২১ ৬৩৪ ৫৩৩",
    "০১৭৫৫ ৭৭৪৮৪৯",
    "০১৩৩৩ ৩৮৩০৩৬",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="">
        <Breadcrumb items={breadcrumbItems} />

        {/* Header Section */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
              ভর্তি সংক্রান্ত নিয়মাবলী
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-32"></div>
          </div>
          {/* <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-6 leading-relaxed">
            শিক্ষার্থী জানুয়ারি ২ তিলেখর <span className="font-bold text-red-600">২০২৬ ইং</span> এর জন্য <span className="font-bold text-red-600">বিশেষ অফার--------</span><br/>
            ভিলেখর <span className="font-bold text-red-600">২৫</span> এর মধ্যে ভর্তি করলে ভর্তি সংক্রান্ত খরচ <span className="font-bold text-red-600">৪০%</span> ছাড় ।
          </p> */}
        </div>

        <div className="max-w-7xl mx-auto pb-12 px-4 space-y-8">
          {/* Main Admission Rules Section */}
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
                    ভর্তি সংক্রান্ত তথ্য
                  </h3>
                </div>
              </div>

              {/* Rules List */}
              <div className="space-y-6 relative z-10">
                {admissionRules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                    <p className="text-base md:text-lg text-slate-700 dark:text-gray-300 leading-relaxed">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>

              {/* Application Process Section */}
              <div className="mt-10 relative z-10">
                <div className="bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-lg px-6 py-3 inline-block mb-6">
                  <h4 className="text-xl md:text-2xl font-bold text-white">
                    ভর্তির সময় ভর্তি ফরমের সাথে যেসব কাগজপত্র জমা দিতে হবে
                  </h4>
                </div>

                <div className="space-y-4 ml-8">
                  {applicationProcess.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="text-green-600 dark:text-green-400 text-xl">
                        ●
                      </span>
                      <p className="text-base md:text-lg text-slate-700 dark:text-gray-300 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Rules */}
              <div className="mt-10 space-y-6 relative z-10">
                {additionalRules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                    <p className="text-base md:text-lg text-slate-700 dark:text-gray-300 leading-relaxed">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>

              {/* Contact Section */}
              <div className="mt-10 relative z-10">
                <div className="bg-gradient-to-r from-green-600 to-green-700 dark:from-green-700 dark:to-green-800 rounded-lg p-6">
                  <h4 className="text-xl md:text-2xl font-bold text-white text-center mb-4">
                    ছাত্রীদের সাথে যোগাযোগ নম্বর (আসর থেকে মাগরিবের পর্যন্ত):
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {phoneNumbers.map((number, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-center gap-2 bg-white/20 dark:bg-white/10 backdrop-blur-sm rounded-lg p-3"
                      >
                        <Phone className="w-5 h-5 text-white" />
                        <span className="text-white font-semibold text-lg">
                          {number}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </InteractiveCardWrapper>
        </div>
      </div>
    </div>
  );
};

export default AdmissionRulesPage;
