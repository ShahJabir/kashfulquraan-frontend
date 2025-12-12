"use client";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import React, { use } from "react";
import Image from "next/image";
import { Calendar, Image as ImageIcon, ArrowLeft } from "lucide-react";
import Link from "next/link";
import RightBackgroundPattern from "@/components/ui/right-background-pattern";
import LeftBackgroundPattern from "@/components/ui/left-background-pattern";

interface MediaDetailPageProps {
  params: Promise<{ id: string }>;
}

const MediaDetailPage = ({ params }: MediaDetailPageProps) => {
  const resolvedParams = use(params);

  // Sample data - in a real app, this would be fetched based on the ID
  const mediaData = {
    id: resolvedParams.id,
    title: "২০২০ এর কালিন বার্ষিক অনুষ্ঠানের স্মৃতিচারণ",
    date: "২০ আগস্ট ২০২০",
    description:
      "কাশফুল কুরআন মাদরাসার ২০২০ সালের বার্ষিক অনুষ্ঠানের বিশেষ মুহূর্তগুলো। এই অনুষ্ঠানে শিক্ষার্থীদের সাংস্কৃতিক পরিবেশনা, পুরস্কার বিতরণ এবং অভিভাবকদের সাথে আনন্দঘন মুহূর্তের ছবি রয়েছে। এই দিনটি ছিল আমাদের সকলের জন্য অত্যন্ত গর্বের এবং আনন্দের। শিক্ষার্থীরা তাদের প্রতিভা প্রদর্শন করেছে এবং সকল অতিথিবৃন্দ তাদের উষ্ণ সমর্থন জানিয়েছেন।",
    category: "photo",
    images: [
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
      "/placeholder.jpg",
    ],
  };

  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "মিডিয়া", href: "/media" },
    { label: mediaData.title, isActive: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Breadcrumb items={breadcrumbItems} />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          href="/media"
          className="inline-flex items-center gap-2 text-custom-green-light hover:text-custom-green-dark dark:hover:text-green-400 transition-colors mb-6 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>মিডিয়া পেজে ফিরে যান</span>
        </Link>

        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 mb-8 border border-gray-200 dark:border-gray-700 relative overflow-hidden">
          <RightBackgroundPattern />
            <LeftBackgroundPattern />
          {/* Title */}
          <div className="mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              {mediaData.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-300">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-custom-green-light" />
                <span>{mediaData.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-custom-green-light" />
                <span>{mediaData.images.length} টি ছবি</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {mediaData.description}
            </p>
          </div>
        </div>

        {/* Images Section Header */}
        <div className="mb-6">
          <div className="inline-block">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 font-serif bg-gradient-to-r from-custom-green-light to-custom-green-dark bg-clip-text text-transparent">
              ছবি গ্যালারি
            </h2>
            <div className="h-1 bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-full w-32"></div>
          </div>
        </div>

        {/* Masonry Grid Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {mediaData.images.map((image, index) => {
            // Generate random aspect ratios for Pinterest-style layout
            const aspectRatios = [
              "aspect-[3/4]",
              "aspect-[4/5]",
              "aspect-[2/3]",
              "aspect-square",
              "aspect-[3/5]",
              "aspect-[4/3]",
              "aspect-[5/4]",
            ];
            const randomAspect = aspectRatios[index % aspectRatios.length];

            return (
              <div
                key={index}
                className="break-inside-avoid group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white dark:bg-gray-800 mb-4"
              >
                <div className={`relative ${randomAspect} overflow-hidden`}>
                  <Image
                    src={image}
                    alt={`${mediaData.title} - ছবি ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white font-medium text-sm">
                        ছবি {index + 1}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Section (Optional for future) */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            মোট {mediaData.images.length} টি ছবি দেখানো হয়েছে
          </p>
        </div>
      </div>
    </div>
  );
};

export default MediaDetailPage;
