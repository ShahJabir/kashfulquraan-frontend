"use client";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface MediaItem {
  id: number;
  title: string;
  date: string;
  image: string;
  category: "photo" | "video";
  year: string;
}

const MediaPage = () => {
  const [activeTab, setActiveTab] = useState<"photo" | "video">("photo");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const router = useRouter();
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "মিডিয়া", isActive: true },
  ];

  const mediaItems: MediaItem[] = [
    {
      id: 1,
      title: "২০ এর কালিন বার্ষিক কিছু ছবি বিশেষ...",
      date: "২০ আগস্ট ২০২০",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2020",
    },
    {
      id: 2,
      title: "২০ এর কালিন বার্ষিক কিছু ছবি বিশেষ...",
      date: "২০ আগস্ট ২০২০",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2020",
    },
    {
      id: 3,
      title: "২০ এর কালিন বার্ষিক কিছু ছবি বিশেষ...",
      date: "২০ আগস্ট ২০২০",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2020",
    },
    {
      id: 4,
      title: "২০ এর কালিন বার্ষিক কিছু ছবি বিশেষ...",
      date: "২০ আগস্ট ২০২০",
      image: "/placeholder.jpg",
      category: "video",
      year: "2020",
    },
    {
      id: 5,
      title: "২০ এর কালিন বার্ষিক স্মৃতি অ্যালবাম – অংশ ১",
      date: "১২ সেপ্টেম্বর ২০২০",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2020",
    },
    {
      id: 6,
      title: "বার্ষিক সাংস্কৃতিক অনুষ্ঠানের ঝলক",
      date: "১৫ সেপ্টেম্বর ২০২০",
      image: "/placeholder.jpg",
      category: "video",
      year: "2020",
    },
    {
      id: 7,
      title: "স্মৃতিচারণ – পুরোনো বন্ধুদের সঙ্গে মুহূর্ত",
      date: "১৮ সেপ্টেম্বর ২০২০",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2020",
    },
    {
      id: 8,
      title: "প্রাক্তনদের পুনর্মিলনী – ভিডিও ডায়েরি",
      date: "২০ সেপ্টেম্বর ২০২০",
      image: "/placeholder.jpg",
      category: "video",
      year: "2020",
    },
    {
      id: 9,
      title: "২০ এর ব্যাচের দিনগুলো – দৃশ্যপট",
      date: "২৫ সেপ্টেম্বর ২০২১",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2021",
    },
    {
      id: 10,
      title: "স্কুল জীবনের শেষ দিন – স্মৃতি বন্দী",
      date: "৩০ সেপ্টেম্বর ২০২১",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2021",
    },
    {
      id: 11,
      title: "পুরোনো ক্যাম্পাস ট্যুর – ভিডিও গল্প",
      date: "০৫ অক্টোবর ২০২১",
      image: "/placeholder.jpg",
      category: "video",
      year: "2021",
    },
    {
      id: 12,
      title: "বন্ধুদের আড্ডা – ছবির ঝুড়ি",
      date: "১০ অক্টোবর ২০২২",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2022",
    },
    {
      id: 13,
      title: "হারানো দিনের গল্প – ছোট ভিডিও",
      date: "১২ অক্টোবর ২০২২",
      image: "/placeholder.jpg",
      category: "video",
      year: "2022",
    },
    {
      id: 14,
      title: "২০ ব্যাচের খেলার দিন – বিশেষ কালেকশন",
      date: "১৫ অক্টোবর ২০২৩",
      image: "/placeholder.jpg",
      category: "photo",
      year: "2023",
    },
    {
      id: 15,
      title: "অনুষ্ঠানের মহড়া – ভিডিও ক্লিপ",
      date: "১৮ অক্টোবর ২০২৪",
      image: "/placeholder.jpg",
      category: "video",
      year: "2024",
    },
  ];

  const years = ["all", "2020", "2021", "2022", "2023", "2024"];

  const filteredMedia = mediaItems.filter(
    (item) =>
      item.category === activeTab &&
      (selectedYear === "all" || item.year === selectedYear)
  );

  const handleMediaClick = (itemId: number) => {
    // Add your click handling logic here
    router.push(`/media/${itemId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Breadcrumb items={breadcrumbItems} />
      <div className="container mx-auto px-4 py-8 rounded-lg">
        {/* Tabs */}
        <div className="mt-8 flex gap-2 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab("photo")}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === "photo"
                ? "text-custom-green-light border-b-2 border-custom-green-light bg-custom-green-light/5 dark:bg-custom-green-light/10"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
            }`}
          >
            ফটো
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === "video"
                ? "text-custom-green-light border-b-2 border-custom-green-light bg-custom-green-light/5 dark:bg-custom-green-light/10"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
            }`}
          >
            ভিডিও
          </button>
        </div>

        {/* Year Filter Buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          {years.map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedYear === year
                  ? "bg-custom-green-light text-white shadow-md"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {year === "all" ? "সব" : year}
            </button>
          ))}
        </div>

        {/* Year Tag */}
        <div className="mt-6 inline-block">
          <span className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 font-medium">
            {selectedYear === "all" ? "সব" : "বছর " + selectedYear}
          </span>
        </div>

        {/* Media Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedia.map((item) => (
            <div
            onClick={ () => handleMediaClick(item.id) }
              key={item.id}
              className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {item.category === "video" && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-custom-green-light ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMedia.length === 0 && (
          <div className="mt-16 text-center py-12">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-gray-400 dark:text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              কোন মিডিয়া পাওয়া যায়নি
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              এই বছরের জন্য কোন {activeTab === "photo" ? "ফটো" : "ভিডিও"} উপলব্ধ
              নেই
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaPage;
