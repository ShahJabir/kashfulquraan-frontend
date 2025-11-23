"use client";
import { MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import Image from "next/image";

const articles = [
  {
    id: 1,
    title: "কালারিয়াস শিক্ষা প্রতিষ্ঠানে নতুন নিবন্ধনা জারি",
    date: "৩১শে সেপ্টেম্বর ২০২৫, ২০: ৫০",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center",
    author: "প্রশাসনিক টিম",
    featuredImage:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center",
    description:
      "আমাদের প্রতিষ্ঠানে নতুন শিক্ষাবর্ষের জন্য ভর্তি কার্যক্রম শুরু হয়েছে। ইচ্ছুক শিক্ষার্থীরা নির্ধারিত সময়ের মধ্যে আবেদন করতে পারবেন।",
    content:
      "এই বছর আমাদের প্রতিষ্ঠানে বিভিন্ন বিভাগে মোট ৫০০ শিক্ষার্থী ভর্তির সুযোগ রয়েছে। হিফয, নূরানী, নাজেরা এবং কিতাব বিভাগে আলাদা আলাদা আসন সংখ্যা নির্ধারণ করা হয়েছে।",
  },
  {
    id: 2,
    title: "৭৫তম অনুষ্ঠান-মাধ্যমিক প্রতিযোগিতা আবৃত্তি প্রতিযোগী নির্দিষ্ট",
    date: "৩০শে সেপ্টেম্বর ২০২৫, ২০: ৫০",
    image:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&h=300&fit=crop&crop=center",
    author: "প্রশাসনিক টিম",
    featuredImage:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800&h=600&fit=crop&crop=center",
    description:
      "আমাদের প্রতিষ্ঠানের বার্ষিক সাংস্কৃতিক অনুষ্ঠানে আবৃত্তি প্রতিযোগিতায় অংশগ্রহণকারী শিক্ষার্থীদের তালিকা প্রকাশিত হয়েছে।",
    content:
      "এবছর আবৃত্তি প্রতিযোগিতায় ৫০ জন শিক্ষার্থী অংশগ্রহণ করবেন। বিচারক হিসেবে থাকবেন প্রখ্যাত কবি ও সাহিত্যিকগণ। পুরস্কার বিতরণী অনুষ্ঠান অক্টোবর মাসে অনুষ্ঠিত হবে।",
  },
  {
    id: 3,
    title:
      "২০২৫ সালের আমাদের পরীক্ষা প্রাক্তনী প্রথম স্থান অর্জনায় থাকে ও মাদরাসা শিক্ষার",
    date: "২৯শে সেপ্টেম্বর ২০২৫, ২০: ৫০",
    image:
      "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=300&fit=crop&crop=center",
    author: "প্রশাসনিক টিম",
    featuredImage:
      "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&h=600&fit=crop&crop=center",
    description:
      "আমাদের প্রতিষ্ঠানের মেধাবী ছাত্র আব্দুল্লাহ আল মামুন জেলা পর্যায়ে প্রথম স্থান অর্জন করেছেন।",
    content:
      "এই অর্জনের মাধ্যমে আমাদের প্রতিষ্ঠানের সুনাম আরও বৃদ্ধি পেয়েছে। তিনি আগামীতে জাতীয় পর্যায়ের প্রতিযোগিতায় অংশগ্রহণ করবেন।",
  },
  {
    id: 4,
    title:
      "মাদরাসা শিক্ষার্থীদের জন্য বিশেষ ইফতার অনুষ্ঠান সপ্তাহেশ প্রাতিষ্ঠানিক তরফ",
    date: "২৮শে সেপ্টেম্বর ২০২৫, ২০: ৫০",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center",
    author: "প্রশাসনিক টিম",
    featuredImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=center",
    description:
      "রমজান মাসে আমাদের প্রতিষ্ঠানে বিশেষ ইফতার অনুষ্ঠানের আয়োজন করা হয়েছে।",
    content:
      "প্রতিদিন মাগরিবের আগে শিক্ষার্থী ও শিক্ষকদের জন্য সম্মিলিত ইফতারের ব্যবস্থা থাকবে। স্থানীয় দাতাদের অনুদানে এই কর্মসূচি পালিত হচ্ছে।",
  },
];

function Articles() {
  const [selectedArticle, setSelectedArticle] = useState(articles[0]);

  const handleArticleClick = (article: (typeof articles)[0]) => {
    setSelectedArticle(article);
  };

  return (
    <section
      className="py-4 px-6 md:px-16 relative overflow-hidden dark:bg-gray-900"
      style={{
        backgroundImage: `url('/islamic-pattern.svg')`,
        backgroundRepeat: "repeat",
        backgroundSize: "100px 100px",
        backgroundColor: "#e8dcc0",
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#e8dcc0]/90 to-[#f2e9d3]/90 dark:from-gray-900/90 dark:to-gray-800/90"></div>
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

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <h2 className="text-2xl md:text-5xl font-bold mb-1 pt-3 font-serif bg-gradient-to-r from-custom-green-light to-custom-green-dark bg-clip-text text-transparent">
              সংবাদ ও প্রতিবেদন
            </h2>
            <div className="h-1 bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-full mx-auto w-32"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
            আমাদের প্রতিষ্ঠানের সর্বশেষ সংবাদ ও কার্যক্রমসমূহ
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Articles List - Left Side */}
          <div className="lg:col-span-2 space-y-4">
            {articles.map((article) => (
              <div
                key={article.id}
                onClick={() => handleArticleClick(article)}
                className={`bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border rounded-2xl p-4 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] group cursor-pointer ${
                  selectedArticle.id === article.id
                    ? "border-[#62ad25] bg-[#62ad25]/10 dark:bg-[#62ad25]/20 shadow-lg scale-[1.02]"
                    : "border-white/20 dark:border-gray-700/40"
                }`}
              >
                <div className="flex gap-4">
                  {/* Article Image */}
                  <div className="w-20 h-20 flex-shrink-0">
                    <Image
                      width={80}
                      height={80}
                      src="/placeholder.jpg"
                      alt={article.title}
                      className="w-full h-full object-cover rounded-xl group-hover:brightness-110 transition-all duration-300"
                    />
                  </div>

                  {/* Article Content */}
                  {/* <div className="flex-1 min-w-0">
                    <h3
                      className={`text-sm font-bold mb-2 line-clamp-3 transition-colors duration-300 ${
                        selectedArticle.id === article.id
                          ? "text-[#62ad25]"
                          : "text-slate-800 group-hover:text-[#62ad25]"
                      }`}
                    >
                      {article.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <Calendar className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock className="w-3 h-3" />
                      <span>{article.date}</span>
                    </div>
                  </div> */}
                  {/* Skeleton Text Section */}
                  <div className="flex-1 min-w-0 space-y-2 animate-pulse">
                    {/* Title Lines */}
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>

                    {/* Author Row */}
                    <div className="flex items-center gap-2 mt-3">
                      <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      <div className="h-3 bg-gray-300 rounded w-1/3"></div>
                    </div>

                    {/* Date Row */}
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      <div className="h-3 bg-gray-300 rounded w-1/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* More Button */}
            <Button className="w-full flex items-center justify-center gap-2 py-3 text-green-500 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors duration-300 group bg-white/70 dark:bg-gray-800/70 hover:bg-white/70 dark:hover:bg-gray-800/70 ">
              <MoreHorizontal className="w-4 h-4" />
              <span className="text-sm font-medium">More</span>
            </Button>
          </div>

          {/* Featured Article - Right Side */}
          <div className="lg:col-span-3">
            <div className="relative max-h-142 h-80 lg:h-full rounded-2xl overflow-hidden group cursor-pointer">
              {/* Background Image */}
              <Image
                width={400}
                height={400}
                src="/placeholder.jpg"
                alt={selectedArticle.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                key={selectedArticle.id} // Force re-render when article changes
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Share Button */}
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300">
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                </svg>
              </button>

              {/* Content */}
              {/* <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h2 className="text-xl md:text-2xl font-bold mb-3 leading-tight">
                  {selectedArticle.title}
                </h2>
                <p className="text-white/90 text-sm mb-4 line-clamp-2">
                  {selectedArticle.description}
                </p>
                {selectedArticle.content && (
                  <p className="text-white/80 text-xs line-clamp-1">
                    {selectedArticle.content}
                  </p>
                )}
              </div> */}
              {/* Skeleton Content (text only) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white animate-pulse">
                {/* Title Skeleton */}
                <div className="h-5 bg-white/40 rounded w-3/4 mb-3"></div>

                {/* Description Skeleton (2 lines) */}
                <div className="h-3 bg-white/30 rounded w-full mb-2"></div>
                <div className="h-3 bg-white/30 rounded w-5/6 mb-4"></div>

                {/* Content Skeleton (optional small line) */}
                <div className="h-2.5 bg-white/20 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Articles;
