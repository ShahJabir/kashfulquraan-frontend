import Image from "next/image";

export default function MessageSection(props: { title?: string }) {
  return (
    <section
      className="py-16 px-6 md:px-20 relative overflow-hidden"
      style={{
        backgroundImage: `url('/islamic-pattern.svg')`,
        backgroundRepeat: "repeat",
        backgroundSize: "100px 100px",
        backgroundColor: "#e8dcc0",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#e8dcc0]/90 to-[#f2e9d3]/90"></div>

      {/* Adjusted max-width + shifted grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 items-center relative z-10 lg:translate-x-6">
        {/* Text Section (now larger) */}
        <div className="order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2c1810] mb-6 font-serif">
            {props.title ?? "আহ্বান"}
          </h2>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-[#d4af37]/20">
            <p className="text-[#2c1810] leading-relaxed text-justify mb-4 text-base md:text-lg">
              মহাগ্রন্থ আল কুরআন বিশ্বমানবতার মুক্তিনামা, সর্বশ্রেষ্ঠ মুজিযা,
              শ্রেষ্ঠতর সংবিধান যেখানে রয়েছে মানব জীবনের সকল দিক ও বিভাগ
              সম্পর্কে সুস্পষ্ট দিক নির্দেশনা। আল-কুরআন সংরক্ষণ আল্লাহর এক
              অভিন্ন প্রতিশ্রুতি। যহাই কুরআনের কোন অংশ নাজিল হয়ে সাথে সাথেই
              কাতিবে ওহীর মাধ্যমে লিখিত করা হত এবং সাহাবায়ে কেরামরা অল্পসময়েই
              মুখস্থ করে নিতেন। এভাবেই যুগে যুগে হিফজুল কুরআনের ব্যবস্থা চলমান
              রয়েছে। মুসলিম (রাঃ) এ বর্ণনা করেছেন, রাসুলুল্লাহ (সঃ) এ প্রসঙ্গে
              বলেন, “তোমাদের মধ্যে সেই ব্যক্তি শ্রেষ্ঠ যে নিজে কুরআন শিখে এবং
              অন্যকে শিক্ষা দেয়”।
            </p>

            <p className="text-[#2c1810] leading-relaxed text-justify mb-4 text-base md:text-lg">
              কুরআন শেখা ও শিক্ষা দেয়া একটি গুরত্বপূর্ণ বিষয় হওয়ায় এর
              গুরুত্ব অনুধাবন করেই এদেশে অসংখ্য হিফজ মাদ্রাসা পরিচালিত হচ্ছে। এ
              ধারার পরিবর্তনের সাক্ষ্য করে যুগের চাহিদার পরিপূর্ণ সক্ষম হাফিজে
              কুরআন ও আলিমা তৈরির উদ্দেশ্যে আমাদের এ আয়োজন। আলিমা মাদ্রাসার
              সিলেবাসের আলোকে বাংলা, ইংরেজি, গণিত ও আধুনিক কম্পিউটার শিক্ষা ও
              কনটেন্টের মাধ্যমে মানসম্মত পাঠদান করে যুগোপযোগী হিফজ ও আলিমা তৈরী
              করা দেশের উন্নয়নে যে কোন প্রতিষ্ঠানে ভর্তি ও লেখাপড়া করার যোগ্য
              করে গড়ে তোলা এবং আন্তর্জাতিক প্রতিযোগিতায় বিজয় অর্জন করার মতো
              দক্ষ ব্যক্তিত্ব গড়ারই আমাদের মূল লক্ষ্য।
            </p>

            <p className="text-[#2c1810] leading-relaxed text-justify mb-4 text-base md:text-lg">
              অতএব, আপনাদের সন্তানকে হাফিজে কুরআন ও আলিমা বানানোর পাশাপাশি
              আধুনিক শিক্ষায় শিক্ষিত করে বর্তমান যুগের চাহিদা পূরণের মাধ্যমে
              আমাদের এই কাঙ্ক্ষিত অভিযানে আপনাকে সক্রিয় অংশগ্রহণের একান্তভাবে
              কামনা করি। আল্লাহ তা'আলা আমাদের প্রত্যেককে কবুল করুন। আমীন।
            </p>

            <div className="flex justify-end mt-6">
              <div className="border border-[#08b817]/40 rounded-md p-4 inline-block">
                <p className="font-bold text-[#2c1810] text-lg text-right">
                  ড. এইচ এম শহীদুল ইসলাম
                  <br />
                  প্রতিষ্ঠাতা চেয়ারম্যান
                  <br />
                  কামিলপুর কুরআন ইনস্টিটিউট রাজশাহী
                  <br />
                  শাহিদিয়া বালিকা মাদ্রাসা
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Image Section (slightly smaller) */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative">
            {/* Decorative Frame */}
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                backgroundImage: `url('/decorative-frame.svg')`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                backgroundPosition: "center",
              }}
            ></div>

            {/* Image inside frame */}
            <div className="relative p-10">
              <div className="bg-white rounded-lg overflow-hidden shadow-2xl border-2 border-[#08b817]">
                <Image
                  src="/male-placeholder.jpg"
                  alt="অধ্যক্ষ ড. মোঃ ফেয়জুর রহমান"
                  width={280}
                  height={360}
                  className="object-cover w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
