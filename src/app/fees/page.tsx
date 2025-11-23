import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FeeCard } from "@/components/cards/FeeCard";
import { NoticeCard } from "@/components/cards/NoticeCard";

const FeesPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "মাদরাসার ফী", isActive: true },
  ];

  // Fee structure data extracted from the images
  const admissionFees = [
    { category: "ভর্তি ফরম / অনলাইন", amount: "২০০/-" },
    {
      category: "ভর্তি ফী \n ক) মক্তব + হিফয \n ক) জেনারেল + সংস্কৃতি",
      amount: "৬,০০০/-",
    },
    { category: "সেশন চার্জ", amount: "৩,০০০/-" },
    { category: "সহপাঠ্য কার্যক্রম", amount: "১,৫০০/-" },
    { category: "সংস্থাপন ফী", amount: "১,৫০০/-" },
    { total: "মোট", amount: "১২,২০০/-" },
  ];

  const yearlyFees = [
    { category: "সেশন চার্জ", amount: "৩,০০০/-" },
    { category: "সহপাঠ্য কার্যক্রম", amount: "১,০০০/-" },
    { category: "সংস্থাপন ফী", amount: "১,০০০/-" },
    { total: "মোট", amount: "৫,০০০/-" },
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

  const residential_daycare_monthlyPaymentStructure = [
    {
      category: "টিউশন ফী \n ক) মক্তব + হিফয \n খ) জেনারেল + সংস্কৃতি",
      amount: "৩,৫০০/-",
    },
    { category: "সেবা যত্ন ফি", amount: "৫০০/-" },
    { category: "মিল চার্জ (৫ বার)", amount: "৩,০০০/-" },
    { category: "আবাসন (সিটভাড়া)", amount: "১,৫০০/-" },
    { total: "মোট", amount: "৮,৫০০/-" },
  ];

  const GeneralFees = [
    {
      category: "মাসিক টিউশন ফী",
      amount: "২,০০০/-",
    },
    { category: "ক্বিরায়াত ও তাজবীদ", amount: "৫০০/-" },
    { category: "সেবা যত্ন", amount: "৩০০/-" },
    { category: "সকাল সন্ধ্যা বিশেষ ক্লাসের টিউটর ফী", amount: "১,৫০০/-" },
    { total: "মোট", amount: "৪,৩০০/-" },
  ];

  const nonResidentMonthlyFees = [
    {
      category: "টিউশন ফী \n ক) মক্তব + হিজয \n খ) জেনারেল + সংস্কৃতি",
      amount: "৩,৫০০/-",
    },
    { category: "সেবাযত্ন ফী", amount: "৫০০/-" },
    { total: "মোট", amount: "৪০০০/-" },
  ];

  const afterschoolMonthlyFees = [
    {
      category: "মাসিক টিউশন ফী\n (একবেলা) মক্তব + হিফয",
      amount: "১,৫০০/-",
    },
    { category: "সেবা ব্যয় ফী", amount: "৫০০/-" },
    { total: "মোট", amount: "২,০০০/-" },
  ];

  return (
    <div>
      <div>
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <div
        className="min-h-screen relative overflow-hidden dark:bg-gray-900"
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
                মাদরাসার ফী প্রদান প্রক্রিয়া
              </h1>
              <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-40"></div>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mt-6 leading-relaxed">
              কাশফুল কুরআন মাদরাসায় আগামী শিক্ষাবর্ষে ভর্তির জন্য আবেদন করুন
            </p>
          </div>

          {/* Important Notice */}
          <NoticeCard title="গুরুত্বপূর্ণ তথ্য" type="warning">
            <div className="space-y-2">
              <p>
                • প্রতি মাসের ০১-১০ তারিখের মধ্যে চলতি মাসের টিউশন ফী, আবাসন ফী
                সহ অন্যান্য যাবতীয় পাওনাদি রশিদের মধ্যমে করতে হবে।
              </p>
              <p>
                • যে কোন লেনদেন লিখিত ও রশিদের মাধ্যমে করতে হবে। গৃহীত রশিদ নিজ
                দ্বায়িত্বে সংরক্ষণ করতে হবে।
              </p>
              <p>
                • কোন কারণে অনলাইন পেমেন্ট করতে চাইলে বিকাশ/নগদ এ প্রদান করতে
                পারবেন। অথবা মাদরাসার একাউন্টে সেলফীন বা ট্রান্সফারের মাধ্যমে
                অর্থ পাঠানো যাবে।
              </p>
              <p>
                • কোন ক্রমেই কোন ব্যক্তিগত নম্বর বা একাউন্টে টাকা প্রদান করা
                যাবে না।
              </p>
              <p>
                • কোন শিক্ষার্থী ব্যাক্তিগত অসুবিধার কারণে ছুটিতে থাকলে তাদের
                কোনো টিউশন, আবাসন, মিলচার্জ ও অন্যান্য ফী মওকুফ করা হবে না।
              </p>
              <p>
                • যদি মাদরাসা কর্তৃপক্ষ বিশেষ কারণে কোনো ছুটি ঘোষণা/প্রদান করতে
                বাধ্য হয় তাহলে সেই ক্ষেত্রে টিউশন, আবাসন, মিলচার্জ ও অন্যান্য ফী
                হিসাব করে মাওকুফ করা হবে।
              </p>
              <p>
                • বার্ষিক ছুটির তালিকা অনুযায়ী মাদরাসা বন্ধ থাকলে সেই সময়ের জন্য
                ছুটির কারণে টিউশন, আবাসন, মিলচার্জ ও অন্যান্য ফী মওকুফ হবে না।
              </p>
            </div>
          </NoticeCard>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Admission Fees */}
            <FeeCard
              title="আবাসিক / অনাবাসিক / ডে-কেয়ার ভর্তিকালীন প্রদেয়"
              description=""
              feeData={admissionFees}
              headerColor="green"
            />

            {/* Yearly Fees */}
            <FeeCard
              title="প্রতি বছর জানুয়ারিতে প্রদেয় (বার্ষিক চার্জ)"
              feeData={yearlyFees}
              headerColor="green"
            />
          </div>

          {/* Hostel Fees */}
          <div className="mb-12">
            <FeeCard
              title="প্রত্যেক শিক্ষার্থীকে প্রতিবছর প্রদেয়"
              feeData={ExtraYearlyFees}
              headerColor="green"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Monthly Payment Structure */}
            <FeeCard
              title="আবাসিক ও ডে-কেয়ার মাসিক প্রদেয়"
              feeData={residential_daycare_monthlyPaymentStructure}
              headerColor="green"
            />

            {/* Monthly Hostel Fees */}
            <FeeCard
              title="জেনারেল শিক্ষার্থীদের প্রদেয়"
              feeData={GeneralFees}
              headerColor="green"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Non-Resident Monthly Fees */}
            <FeeCard
              title="অনাবাসিক মাসিক প্রদেয়"
              feeData={nonResidentMonthlyFees}
              headerColor="green"
            />

            {/* Day Care Monthly Fees */}
            <FeeCard
              title="আফটার স্কুল মক্তবদের মাসিক প্রদেয়"
              feeData={afterschoolMonthlyFees}
              headerColor="green"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeesPage;
