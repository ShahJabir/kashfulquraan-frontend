import Image from "next/image";

export default function MessageSection(props: { title?: string }) {
  return (
    <section
      className="py-16 px-6 md:px-20 relative overflow-hidden dark:bg-gray-900"
      style={{
        backgroundImage: `url('/islamic-pattern.svg')`,
        backgroundRepeat: "repeat",
        backgroundSize: "100px 100px",  
        backgroundColor: "#e8dcc0",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#e8dcc0]/90 to-[#f2e9d3]/90 dark:from-gray-900/90 dark:to-gray-800/90"></div>

      {/* Adjusted max-width + shifted grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 items-center relative z-10 lg:translate-x-6">
        {/* Text Section (now larger) */}
        <div className="order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-400 mb-6 font-serif">
            {props.title ?? "আহ্বান"}
          </h2>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-[#d4af37]/20 dark:border-[#d4af37]/40">
            <p className="text-[#2c1810] dark:text-gray-200 leading-relaxed text-justify mb-4 text-base md:text-lg">
              মহাগ্রন্থ আল কুরআন বিশ্বমানবতার মুক্তিসনদ, সর্বশ্রেষ্ঠ মুজিজা,
              যুগশ্রেষ্ঠ সংবিধান যাতে রয়েছে মানব জীবনের সকল দিক ও বিভাগ সম্পর্কে
              সুস্পষ্ঠ দিক নির্দেশনা। আল কুরআন সংরক্ষণ আল্লাহর এক অভিনব পদ্ধতি।
              যখনই আল কুরআনের কোন অংশ নাযিল হতো সাথে সাথেই কাতিবে ওহী দ্বারা
              লিপিবদ্ধ করা হতো এবং সাহাবায়েকেরাম অংশটুকু মুখস্থ করে নিতেন। এভাবে
              যুগ যুগ ধরে কুরআন সংরক্ষণ ও হিফযের ব্যবস্থা চলে আসছে। রসূল (সঃ) এ
              ব্যাপারে উৎসাহ প্রদান করে বলেছেন – “তোমাদের মধ্যে সেই ব্যক্তি
              সর্বোত্তম যে নিজে শিখে এবং অপরকে শেখায়।”
            </p>

            <p className="text-[#2c1810] dark:text-gray-200 leading-relaxed text-justify mb-4 text-base md:text-lg">
              আমাদের দেশের শিক্ষাব্যবস্থায় হিফজুল কুরআন একটি গুরুত্বপূর্ণ বিষয়
              হওয়ায় এর প্রয়োজনীয়তা অনুধাবন করেই এদেশে অসংখ্য হিফয মাদরাসা
              পরিচালিত হচ্ছে। এ ধারার পরিবর্তন সাধন করে যুগের চাহিদা পূরণে সক্ষম
              হাফিযে কুরআন ও আলিমা তৈরীর উদ্দেশ্যে আমাদের এ আয়োজন। আলীয়া
              মাদরাসার সিলেবাসের আলোকে বাংলা, ইংরেজী, গণিত ও আরবীসহ কম্পিউটার
              শিক্ষা ও কন্টেন্ট এর মাধ্যমে বাস্তবমুখী পাঠদান করে যুগোপযোগী
              হাফেযা ও আলেমা তৈরি করে দেশের উন্নত শ্রেষ্ঠ যে কোন প্রতিষ্ঠানে
              ভর্তি ও লেখাপড়া করার যোগ্য করে গড়ে তোলা এবং আন্তর্জাতিক
              প্রতিযোগিতায় শ্রেষ্ঠত্ব অর্জন করার মত যুগ শ্রেষ্ঠ ব্যক্তিত্ব
              গড়াই হচ্ছে আমাদের মূল কাজ।
            </p>

            <p className="text-[#2c1810] dark:text-gray-200 leading-relaxed text-justify mb-4 text-base md:text-lg">
              অতএব আপনার সন্তানকে হাফিযে কুরআন ও আলেমা বানানোর পাশাপাশি আধুনিক
              শিক্ষায় শিক্ষিত করে বর্তমান যুগের চাহিদা পূরণে আমাদের এই কাফেলায়
              আপনার সক্রিয় অংশগ্রহণ একান্তভাবে কামনা করছি। আল্লাহ তা’য়ালা আমাদের
              প্রচেষ্ঠা কবুল করুন। আমীন।
            </p>

            <div className="flex justify-end mt-6">
              <div className="border border-[#08b817]/40 dark:border-[#08b817]/60 rounded-md p-4 inline-block">
                <p className="font-bold text-[#2c1810] dark:text-gray-200 text-lg text-right">
                  ড. এইচ এম শহীদুল ইসলাম
                  <br />
                  প্রতিষ্ঠাতা চেয়ারম্যান
                  <br />
                  কাশফুল কুরআন শাহীদিয়া বালিকা মাদরাসা, রাজশাহী
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Image Section (slightly smaller) */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative w-[320px] h-[380px] flex items-center justify-center">
            {/* Decorative Frame */}
            <div
              className="absolute inset-0 bg-center bg-no-repeat bg-contain z-10 scale-110 lg:scale-150"
              style={{
                backgroundImage: `url('/decorative-frame.svg')`,
              }}
            ></div>

            {/* Image inside frame */}
            <div className="relative z-0 w-[250px] h-[320px] rounded-xl overflow-hidden shadow-xl border-2 border-[#08b817] bg-white lg:scale-140">
              <Image
                src="/chairman.jpg"
                alt="অধ্যক্ষ ড. মোঃ ফেয়জুর রহমান"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
