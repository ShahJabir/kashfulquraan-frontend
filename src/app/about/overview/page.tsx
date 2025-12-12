import { Breadcrumb } from "@/components/ui/breadcrumb";
import { InteractiveCardWrapper } from "@/components/cards/InteractiveCardWrapper";
import LeftBackgroundPattern from "@/components/ui/left-background-pattern";
import RightBackgroundPattern from "@/components/ui/right-background-pattern";
export default function OverviewPage() {
  // const featureCards = [
  //   {
  //     id: 1,
  //     title: 'Learn about our history',
  //     image: {
  //       src: '/placeholder.jpg',
  //       alt: 'Historical Islamic architecture with arched corridors'
  //     },
  //     cta: {
  //       text: 'Learn more',
  //       href: '/history'
  //     },
  //     bgColor: 'bg-blue-50'
  //   },
  //   {
  //     id: 2,
  //     title: 'Our Mission and Vision',
  //     image: {
  //       src: '/placeholder.jpg',
  //       alt: 'Beautiful white mosque with blue sky background'
  //     },
  //     cta: {
  //       text: 'Learn more',
  //       href: '/mission-vision'
  //     },
  //     bgColor: 'bg-blue-50'
  //   },
  //   {
  //     id: 3,
  //     title: 'See what we offer at a glance',
  //     image: {
  //       src: '/placeholder.jpg',
  //       alt: 'Students in traditional dress reading books'
  //     },
  //     cta: {
  //       text: 'Learn more',
  //       href: '/offerings'
  //     },
  //     bgColor: 'bg-purple-50'
  //   }
  // ]

  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "এক নজরে বাংলাদেশ", isActive: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Breadcrumb Navigation */}
      <Breadcrumb items={breadcrumbItems} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* আমাদের লক্ষ্য Section */}
        <InteractiveCardWrapper>
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-2xl p-8 md:p-12 shadow-xl">
            {/* Background Pattern */}
            <RightBackgroundPattern />
            
            <div className="mb-6 relative z-10">
              <div className="inline-block bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-lg px-6 py-3 mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  আমাদের লক্ষ্য
                </h3>
              </div>
            </div>
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 dark:text-gray-200 relative z-10">
              দেশের সৎ ও যোগ্য নাগরিক গঠনে আধুনিক পদ্ধতিতে আল কুরআনের শিক্ষা ও
              প্রচারের মাধ্যমে আর্থিক কল্যাণ, পরকালীন সফলতা ও আল্লাহর সন্তষ্টি
              অর্জন।
            </p>
          </div>
        </InteractiveCardWrapper>

        {/* আমাদের উদ্দেশ্য Section */}
        <InteractiveCardWrapper>
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-2xl p-8 md:p-12 shadow-xl">
            {/* Background Pattern */}
            <LeftBackgroundPattern/>

            <div className="mb-6 relative z-10">
              <div className="inline-block bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-lg px-6 py-3 mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  আমাদের উদ্দেশ্য
                </h3>
              </div>
            </div>
            <ul className="space-y-4 relative z-10">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-3 h-3 bg-custom-golden dark:bg-custom-golden-light rounded-full mt-3"></span>
                <p className="text-lg md:text-xl text-slate-700 dark:text-gray-300 leading-relaxed">
                  ইসলামী আধুনিক শিক্ষার সমন্বয়ে আর্দশ জাতি গঠন।
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-3 h-3 bg-custom-golden dark:bg-custom-golden-light rounded-full mt-3"></span>
                <p className="text-lg md:text-xl text-slate-700 dark:text-gray-300 leading-relaxed">
                  যুগোপযোগী শিক্ষাদান করে শ্রেষ্ঠ হাফিয়া ও আলিমা তৈরী।
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-3 h-3 bg-custom-golden dark:bg-custom-golden-light rounded-full mt-3"></span>
                <p className="text-lg md:text-xl text-slate-700 dark:text-gray-300 leading-relaxed">
                  শরীয়হ সম্মত পন্থায় আর্থিক উন্নয়ন ও আর্ত-মানবতার কল্যাণ
                  সাধন।
                </p>
              </li>
            </ul>
          </div>
        </InteractiveCardWrapper>

        {/* নিয়োগ Section */}
        <InteractiveCardWrapper>
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden">
            {/* Background Pattern */}
            <RightBackgroundPattern />

            <div className="mb-6 relative z-10">
              <div className="inline-block bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-lg px-6 py-3 mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  নিবেদন
                </h3>
              </div>
            </div>
            <p className="text-lg md:text-xl leading-relaxed relative z-10 text-slate-700 dark:text-gray-300">
              আপনাদের মেয়েকে হাফিযে কুরআন ও আলিমা বানানোর জন্য আধুনিক শিক্ষায়
              শিক্ষিত করে নেক সন্তান হিসেবে গড়ে তুলতে রাজশাহীর সেরা শিক্ষা
              প্রতিষ্ঠান কাশফুল কুরআন শহীদিয়া বালিকা মাদরাসায় ভর্তি জন্য একবার
              হলেও আসুন, আমাদের কার্যক্রম দেখুন, তারপর সিদ্ধান্ত নিন ।
            </p>
          </div>
        </InteractiveCardWrapper>
        {/* <FeatureCardsGrid cards={featureCards} className='p-2'/> */}
      </div>
    </div>
  );
}
