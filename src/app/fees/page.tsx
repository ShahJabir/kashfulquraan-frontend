import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FeeCard } from "@/components/cards/FeeCard";
import { NoticeCard } from "@/components/cards/NoticeCard";
import { div } from "framer-motion/client";


const FeesPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "মাদরাসার ফী", isActive: true },
  ];

  // Fee structure data extracted from the images
  const admissionFees = [
    { category: "ভর্তি ফরম / অনলাইন", amount: "২০০/-" },
    { category: "ভর্তি ফী", amount: "২৫০০/-" },
    { category: "ক) গর্ল + হিফয", amount: "৩০০০/-" },
    { category: "খ) জেনারেল+সংস্কৃতি", amount: "৩০০০/-" },
    { category: "সেশন চার্জ", amount: "৩০০০/-" },
    { category: "সংস্থাপনিক কার্যক্রম", amount: "১৫০০/-" },
    { category: "সংস্থাপন ফী", amount: "১৫০০/-" },
    { total: "মোট", amount: "১২,২০০/-" },
  ];

  const yearlyFees = [
    { category: "সেশন চার্জ", amount: "৩০০০/-" },
    { category: "সংস্থাপনিক কার্যক্রম", amount: "১০০০/-" },
    { category: "সংস্থাপন ফী", amount: "১০০০/-" },
    { total: "মোট", amount: "৫০০০/-" },
  ];

  const hostelFees = [
    { category: "ভর্তি ফরম", amount: "২০০/-" },
    { category: "ভর্তি ফী", amount: "২৫০০/-" },
    { category: "সংস্থাপন", amount: "১৫০০/-" },
    { category: "সেশন চার্জ", amount: "১৫০০/-" },
    { total: "মোট", amount: "৫২০০/-" },
  ];

  const monthlyPaymentStructure = [
    { category: "মাসিক টিউশন ফী", amount: "২০০০/-" },
    { category: "স্কুলিয়েট ও তাফসীর", amount: "৫০০/-" },
    { category: "সেবা ব্যয়", amount: "৩০০/-" },
    { category: "কুরআনের মান", amount: "১২০০/-" },
    { category: "সন্ধ্যা সাহিত্য বিশেষ কোর্সের টিউশন ফী", amount: "১৫০০/-" },
    { total: "মোট", amount: "৫৫০০/-" },
  ];

  const monthlyHostelFees = [
    {
      category: "টিউশন ফী\nক) গর্ল + হিফয\nখ) জেনারেল + সংস্কৃতি",
      amount: "২০০০/-\n২৫০০/-",
    },
    { category: "সেবা ব্যয় ফী", amount: "৫০০/-" },
    { total: "মোট", amount: "৮০০/-" },
  ];

  const nonResidentMonthlyFees = [
    { category: "মাসিক টিউশন ফী (এক্সট্রানা) গর্ল + হিফয", amount: "১৫০০/-" },
    { category: "সেবাময় ফী", amount: "৩০০/-" },
    { total: "মোট", amount: "১৮০০/-" },
  ];

  const dayCareMonthlyFees = [
    {
      category: "টিউশন ফী\nক) গর্ল + হিফয\nখ) জেনারেল + সংস্কৃতি",
      amount: "২০০০/-\n১৫০০/-",
    },
    { category: "সেবা ব্যয় ফী", amount: "৫০০/-" },
    { category: "মিল চার্জ (৫ বেলা)", amount: "২২০০/-" },
    { category: "আবাসন (বিশেষ)", amount: "১২০০/-" },
    { total: "মোট", amount: "৭৩০০/-" },
  ];

  const otherFees = [
    { category: "বার্ষিক ম্যাগাজিন", amount: "৫০০/-" },
    {
      category:
        "বার্ষিক অনুষ্ঠান\nক) হিফয সমাপনীং\nখ) হিফয সমর গ্রহণ অনুষ্ঠানী\nগ) নাল্লা সমর গ্রহণ অনুষ্ঠানী\nঘ) সাধারণ সমর শিক্ষার্থী",
      amount: "৫০০০/-\n২০০০/-\n১০০০/-\n৫০০/-",
    },
    {
      category: "বার্ষিক (কুল পাত) (২ বার), আলাদা অর্যোনাল ও স্ট্রেট চার্জ",
      amount: "৮০০/-",
    },
    {
      category: "স্মার্ট গ্রুপ (এইচবার), আলাদা অর্যোনাল ও বয় চার্জ",
      amount: "২০০০/-",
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
      <div className="absolute inset-0 bg-gradient-to-r from-[#e8dcc0]/90 to-[#f2e9d3]/90"></div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        

        {/* Header Section */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-block">
            <h1 className="text-4xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#15b300] bg-clip-text text-transparent">
              মাদরাসার ফী প্রদান প্রক্রিয়া
            </h1>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#15b300] rounded-full mx-auto w-40"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-6 leading-relaxed">
            কাশফুল কুরআন মাদরাসায় আগামী শিক্ষাবর্ষে ভর্তির জন্য আবেদন করুন
          </p>
        </div>

        {/* Important Notice */}
        <NoticeCard title="গুরুত্বপূর্ণ তথ্য" type="warning">
          <div className="space-y-2">
            <p>
              • প্রতি মাসের ০১-১০ তারিখের মধ্যে চলতি মাসের টিউশন ফী, আবাসন ফী সহ
              অন্যান্য মাসিক পরিশোধ করতে হবে।
            </p>
            <p>
              • কেউ যদি নির্ধারিত দিনের মধ্যে চলতি মাসের ফি পরিশোধ করতে হবে।
              মৃত্যুর রশিদ তো নগরীচিত্র কম্পেটিটর কড়ে হবে।
            </p>
            <p>
              • বৈশাখ করার অনুমতির পদে করে রাখেন। দেরি করে/দেরী এ প্রদান করতে
              পারেন।
            </p>
            <p>
              • কোন ক্ষেত্রে কোন বাধাগ্রস্ত নদের বা একাউন্টে থেকা প্রদান করা
              যাবে না।
            </p>
          </div>
        </NoticeCard>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Admission Fees */}
          <FeeCard
            title="ভর্তি সংক্রান্ত তথ্য"
            description="আবাসিক / অনাবাসিক / ডে-কেয়ার ভর্তিকরণ প্রদেয়"
            feeData={admissionFees}
            headerColor="green"
          />

          {/* Yearly Fees */}
          <FeeCard
            title="প্রতি বছর জানুয়ারিতে প্রদেয়"
            feeData={yearlyFees}
            headerColor="green"
          />
        </div>

        {/* Hostel Fees */}
        <div className="mb-12">
          <FeeCard
            title="আবাসন স্কুল মেস্ত্র (একবেলা) প্রদেয়"
            feeData={hostelFees}
            headerColor="green"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Monthly Payment Structure */}
          <FeeCard
            title="মাসিক প্রদানের কাঠামো"
            feeData={monthlyPaymentStructure}
            headerColor="green"
          />

          {/* Monthly Hostel Fees */}
          <FeeCard
            title="মাসিক আবাসন ফী"
            feeData={monthlyHostelFees}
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
            title="ডে-কেয়ার মাসিক প্রদেয়"
            feeData={dayCareMonthlyFees}
            headerColor="green"
          />
        </div>

        {/* Other Fees */}
        <div className="mb-12">
          <FeeCard
            title="অন্যান্য প্রদেয়"
            feeData={otherFees}
            headerColor="green"
          />
        </div>
      </div>
    </div>
    </div>
  );
};

export default FeesPage;
