import React from "react";
import { notFound } from "next/navigation";
import { sampleEvents } from "@/data/events";
import { Calendar, Download, AlertCircle, Bell, Megaphone } from "lucide-react";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";

interface EventPageProps {
  params: Promise<{
    id: string;
  }>;
}

const EventPage = async ({ params }: EventPageProps) => {
  const { id } = await params;
  const event = sampleEvents.find((e) => e.id === id);

  if (!event) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("bn-BD", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getEventTypeStyles = (type: string) => {
    switch (type) {
      case "urgent":
        return {
          badge:
            "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800",
          icon: <AlertCircle className="h-5 w-5" />,
          label: "জরুরী",
        };
      case "warning":
        return {
          badge:
            "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800",
          icon: <Megaphone className="h-5 w-5" />,
          label: "সতর্কতা",
        };
      case "event":
        return {
          badge:
            "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 border-blue-200 dark:border-blue-800",
          icon: <Bell className="h-5 w-5" />,
          label: "অনুষ্ঠান",
        };
      default:
        return {
          badge:
            "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700",
          icon: <Bell className="h-5 w-5" />,
          label: "সাধারণ",
        };
    }
  };

  const typeStyles = getEventTypeStyles(event.type);

  // Convert Google Drive link to embeddable format
  const getEmbedUrl = (url: string) => {
    if (!url) return "";

    // Check if it's a Google Drive link
    const driveMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (driveMatch) {
      const fileId = driveMatch[1];
      return `https://drive.google.com/file/d/${fileId}/preview`;
    }

    // Return original URL if not a Drive link
    return url;
  };

  const embedUrl = event.pdfUrl ? getEmbedUrl(event.pdfUrl) : "";

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Breadcrumb
          items={[
            { label: "হোম", href: "/" },
            { label: "নোটিশ", isActive: true },
            
          ]}
        />
      </div>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - PDF Viewer */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden h-fit">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-custom-green-light to-custom-green-dark dark:from-custom-green-light  dark:to-custom-green-dark p-8 text-white">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold mb-4 leading-relaxed">
                    {event.title}
                  </h1>
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 text-emerald-100">
                <Calendar className="h-5 w-5" />
                <span className="text-lg font-medium">
                  {formatDate(event.date)}
                </span>
              </div>
            </div>

            {/* Description Section */}
            <div className="p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-emerald-600 dark:bg-emerald-500 rounded-full"></span>
                বিস্তারিত বিবরণ
              </h2>
              {event.description ? (
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-line">
                    {event.description}
                  </p>
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400 italic">
                  এই নোটিশের জন্য কোন বিস্তারিত বিবরণ নেই।
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 dark:bg-gray-800 px-8 py-6 border-t border-gray-200 dark:border-gray-700">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>হোম পেজে ফিরে যান</span>
              </Link>
            </div>
          </div>

          {/* Right Column - Event Details */}
          {event.pdfUrl && (
            <div className="lg:sticky lg:top-6 h-fit">
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                <div className="bg-gradient-to-r from-custom-green-light  to-custom-green-dark dark:from-custom-green-light dark:to-custom-green-dark p-4 text-white">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    সংযুক্ত ডকুমেন্ট
                  </h3>
                </div>
                <div className="relative bg-gray-100 dark:bg-gray-800">
                  <iframe
                    src={embedUrl}
                    className="w-full h-[600px] lg:h-[700px]"
                    title="PDF Viewer"
                    allow="autoplay"
                  />
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                  <Link
                    href={event.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="w-full inline-flex items-center justify-center gap-3 px-6 py-3 bg-custom-green-light hover:bg-custom-green-dark dark:bg-custom-green-dark dark:hover:bg-custom-green-light text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    <Download className="h-5 w-5" />
                    <span>PDF ডাউনলোড করুন</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventPage;
