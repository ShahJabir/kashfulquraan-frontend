import CommingSoon from '@/components/CommingSoon';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const PlanPage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'প্রতিষ্ঠার পরিকল্পনা', isActive: true },
  ];
  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      
    <section className="bg-gradient-to-r from-[#056608] to-[#52C755] text-white py-16">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">প্রতিষ্ঠার পরিকল্পনা</h2>
          <p className="text-xl mt-4">
            কাশফুল কুরআন ইনস্টিটিউট ভবিষ্যতে আরও আধুনিক সুযোগ-সুবিধা প্রদান করবে এবং নতুন পাঠ্যক্রমের সাথে শিক্ষার্থীদের উন্নত শিক্ষার সুযোগ সৃষ্টি করবে।
          </p>
        </div>

        {/* Introduction */}
        <div className="text-lg leading-relaxed space-y-6 mb-8">
          <p>
            কাশফুল কুরআন ইনস্টিটিউটের পরিকল্পনা হল শুধুমাত্র স্থানীয় শিক্ষার্থীদের জন্য নয়, বরং বিশ্বব্যাপী মুসলিম সমাজের জন্য কুরআন শিক্ষার সুযোগ সৃষ্টি করা। ভবিষ্যতে, আমরা আমাদের শিক্ষার মান উন্নত করার পাশাপাশি আরও আধুনিক প্রযুক্তি ব্যবহার করে শিক্ষার্থীদের আরো কার্যকরী শিক্ষা প্রদান করতে চাই।
          </p>
          <p>
            এই প্রতিষ্ঠানটি দেশের সকল স্তরের মুসলিম নারী-পুরুষের জন্য একটি আদর্শ শিক্ষা কেন্দ্র হয়ে উঠবে, যেখানে তারা কুরআন, ইসলামিক ইতিহাস এবং অন্যান্য ধর্মীয় বিষয় শেখার পাশাপাশি আধুনিক বিশ্বের প্রতি তাদের দৃষ্টিভঙ্গি তৈরি করবে।
          </p>
        </div>

        {/* Key Strategic Plans Section */}
        <div className="mt-10">
          <h3 className="text-2xl font-semibold text-center mb-4">আমাদের মূল পরিকল্পনা</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Infrastructure Development */}
            <div className="bg-white text-green-800 p-6 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold">বসতিপূর্ন প্রতিষ্ঠান এবং শিক্ষার সুযোগ</h4>
              <p>
                কাশফুল কুরআন ইনস্টিটিউট ভবিষ্যতে আরও উন্নত শিক্ষাকক্ষ, কনফারেন্স হল এবং ছাত্র-ছাত্রীদের জন্য আবাসন সুবিধা সম্প্রসারণ করবে।
              </p>
            </div>

            {/* Technological Advancements */}
            <div className="bg-white text-green-800 p-6 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold">প্রযুক্তি ও ডিজিটাল শিক্ষার উন্নতি</h4>
              <p>
                আধুনিক শিক্ষার প্রতি আমাদের গুরুত্বের অংশ হিসেবে, আমরা অনলাইন শিক্ষার জন্য নতুন ডিজিটাল প্ল্যাটফর্ম তৈরি করতে যাচ্ছি। এতে, ছাত্র-ছাত্রীরা যে কোনও স্থানে থেকে কুরআন শিক্ষা নিতে পারবেন।
              </p>
            </div>

            {/* Community Engagement */}
            <div className="bg-white text-green-800 p-6 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold">সামাজিক ও সম্প্রদায়িক উদ্যোগ</h4>
              <p>
                কাশফুল কুরআন ইনস্টিটিউট বিভিন্ন সমাজসেবা প্রকল্প এবং আন্তর্জাতিক কুরআন শিক্ষা কর্মসূচি চালু করার পরিকল্পনা করছে যাতে আমাদের শিক্ষা সবার জন্য পৌঁছাতে পারে।
              </p>
            </div>
          </div>
        </div>

        {/* Specific Goals */}
        <div className="mt-10">
          <h3 className="text-2xl font-semibold text-center mb-4">বিশেষ লক্ষ্যসমূহ</h3>
          <div className="space-y-6 text-lg">
            <p>1. **শিক্ষার্থীদের সংখ্যা বৃদ্ধি**: প্রতি বছরে শিক্ষার্থীদের সংখ্যা বাড়ানোর জন্য আমরা বিভিন্ন পদ্ধতি গ্রহণ করব।</p>
            <p>2. **শিক্ষার্থীদের শৃঙ্খলা এবং নৈতিক উন্নতি**: আমাদের লক্ষ্য শিক্ষার্থীদের শুধু শিক্ষাই নয়, তাদের চরিত্রের উন্নতিও নিশ্চিত করা।</p>
            <p>3. **বিশ্ববিদ্যালয়ের সাথে সম্পর্ক প্রতিষ্ঠা**: আমরা বিভিন্ন বিশ্বস্ত ইসলামী বিশ্ববিদ্যালয়ের সাথে সম্পর্ক স্থাপন করতে চাই, যাতে শিক্ষার্থীরা আরও উন্নত শিক্ষার সুযোগ পায়।</p>
          </div>
        </div>

        {/* Visual Progress (Optional) */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-center mb-4">অগ্রগতি চিত্র</h3>
          <div className="flex justify-center items-center space-x-8">
            {/* Example Progress Bar */}
            <div className="w-64">
              <p className="text-center">প্রযুক্তি ব্যবহারের অগ্রগতি</p>
              <div className="h-2 bg-gray-300 rounded-full mt-2">
                <div className="h-2 bg-green-600 rounded-full w-3/4"></div>
              </div>
            </div>
            <div className="w-64">
              <p className="text-center">বিল্ডিং উন্নয়ন অগ্রগতি</p>
              <div className="h-2 bg-gray-300 rounded-full mt-2">
                <div className="h-2 bg-green-600 rounded-full w-1/2"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
    </div>
  )
}

export default PlanPage