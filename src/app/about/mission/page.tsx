import Committee from '@/components/Committee'
import MessageSection from '@/components/MessageSection'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const MissionPage = () => {const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'লক্ষ্য ও উদ্দেশ্য', isActive: true },
  ];
  return (
    <div className='bg-gray-50 dark:bg-gray-900'>
      <Breadcrumb items={breadcrumbItems} />
        <div className="text-center mb-12">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-custom-green-light to-custom-green-dark bg-clip-text text-transparent">
              লক্ষ্য ও উদ্দেশ্য
            </h2>
            <div className="h-1 bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-full mx-auto w-20"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
            আমাদের অভিজ্ঞ ও দক্ষ শিক্ষকমন্ডলীর সাথে পরিচিত হন
          </p>
        </div>
        <MessageSection />

        <section className="bg-gradient-to-r from-[#056608] to-[#52C755] text-white py-16">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-8">
          
          <h1 className="text-3xl mt-4">
            কাশফুল কুরআন ইনস্টিটিউটের মূল লক্ষ্য হল শিক্ষার্থীদের ধর্মীয় এবং আধ্যাত্মিক জ্ঞান অর্জন এবং তাদের সঠিক পথে পরিচালিত করা।
          </h1>
        </div>

        {/* Mission Statement */}
        <div className="text-lg leading-relaxed space-y-6 mb-8">
          <p>
            **লক্ষ্য**:  
            কাশফুল কুরআন ইনস্টিটিউটের মূল লক্ষ্য হল কুরআন শিক্ষার মাধ্যমে ধর্মীয় ও আধ্যাত্মিক জ্ঞানের বিকাশ ঘটানো। শিক্ষার্থীদের সঠিক নৈতিকতা ও শৃঙ্খলা শিক্ষা দেওয়া এবং তাদের একজন ভালো মানুষ হিসেবে গড়ে তোলা। এই লক্ষ্য অর্জন করার জন্য আমরা একটি আধুনিক ও কার্যকরী শিক্ষা পদ্ধতি ব্যবহার করি, যা কুরআন ও ইসলামী শিক্ষার প্রতি তাদের ভালোবাসা এবং শ্রদ্ধা তৈরি করে।
          </p>
        </div>

        {/* Objectives Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white text-green-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold">শিক্ষার্থীদের আধ্যাত্মিক ও শিক্ষাগত উন্নতি</h3>
            <p>
              আমাদের উদ্দেশ্য হল শিক্ষার্থীদের শুধু পাঠ্যক্রম অনুযায়ী শিক্ষা দেওয়া নয়, বরং তাদের আধ্যাত্মিক উন্নতিও সাধন করা। আমরা শিক্ষার্থীদের মধ্যে বিশ্বাস, ধৈর্য এবং সহনশীলতার মতো মূল্যবোধ গড়ে তুলতে চাই।
            </p>
          </div>

          <div className="bg-white text-green-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold">ইসলামিক শিক্ষার আলোকে জীবন গঠন</h3>
            <p>
              কাশফুল কুরআন ইনস্টিটিউটের অন্যতম প্রধান উদ্দেশ্য হল শিক্ষার্থীদের ইসলামী শিক্ষার আলোকে তাদের জীবন গঠন করতে সহায়তা করা। এতে তারা কেবল কুরআন শিখবে না, বরং ইসলামের মৌলিক শিক্ষা, মূল্যবোধ, ও সমাজের প্রতি দায়িত্ববোধও শিখবে।
            </p>
          </div>

          <div className="bg-white text-green-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold">ভালো শিক্ষা ও নৈতিক শিক্ষার মাধ্যমে সমাজে অবদান রাখা</h3>
            <p>
              আমাদের উদ্দেশ্য হল যে শিক্ষার্থীরা আমাদের প্রতিষ্ঠান থেকে শিক্ষা লাভ করবে, তারা সমাজের প্রতি দায়িত্বশীল এবং নৈতিকভাবে দৃঢ় হবে। তারা সমাজের উন্নতি ও কল্যাণে অবদান রাখতে সক্ষম হবে, যা একটি সুষ্ঠু ও সমৃদ্ধ সমাজ গঠনে সহায়ক হবে।
            </p>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="mt-12 text-center">
          <p className="text-lg font-semibold">আমরা আপনাকে আমাদের সঙ্গে যুক্ত হতে আমন্ত্রণ জানাচ্ছি। একসাথে আমরা একটি আলোকিত ভবিষ্যতের দিকে এগিয়ে যেতে পারব।</p>
        </div>
      </div>
    </section>
    <Committee />
    </div>  
    )
}

export default MissionPage