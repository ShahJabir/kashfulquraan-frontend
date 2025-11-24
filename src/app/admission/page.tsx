"use client";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { InteractiveCardWrapper } from "@/components/cards/InteractiveCardWrapper";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  FileText,
  Download,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import React from "react";

const AdmissionPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "ভর্তি", isActive: true },
  ];

  // const courses = [
  //   {
  //     name: "হিফয বিভাগ",
  //     duration: "২-৩ বছর",
  //     eligibility: "বয়স: ৭-১৩ বছর",
  //     fees: "",
  //     description: "পবিত্র কুরআন মুখস্থ করার কোর্স",
  //     seats: "",
  //     admissionOpen: true,
  //   },
  //   {
  //     name: "নূরাণী মক্তব",
  //     duration: "২ মাস",
  //     eligibility: "",
  //     fees: "",
  //     description: "কুরআন শিক্ষার প্রাথমিক কোর্স",
  //     seats: "",
  //     admissionOpen: true,
  //   },
  //   {
  //     name: "নাজেরা বিভাগ",
  //     duration: "৬ মাস",
  //     eligibility: "",
  //     fees: "",
  //     description: "কুরআন তেলাওয়াত ও তাজবীদ কোর্স",
  //     seats: "",
  //     admissionOpen: true,
  //   },
  //   {
  //     name: "কিতাব বিভাগ",
  //     duration: "৪-৬ বছর",
  //     eligibility: "বয়স: ১৫-২৫ বছর",
  //     fees: "মাসিক ২,০০০ টাকা",
  //     description: "আরবি ভাষা ও ইসলামী শিক্ষা কোর্স",
  //     seats: "৪০ টি",
  //     admissionOpen: false,
  //   },
  // ];

  const admissionSteps = [
    "আবেদনপত্র পূরণ করুন",
    "প্রয়োজনীয় কাগজপত্র জমা দিন",
    "লিখিত পরীক্ষায় অংশগ্রহণ করুন",
    "মৌখিক পরীক্ষায় অংশগ্রহণ করুন",
    "ভর্তি ফি প্রদান করুন",
  ];

  const requiredDocuments = [
    "জন্ম নিবন্ধন সনদ (সত্যায়িত কপি)",
    "ছাড়পত্র সনদ",
    "অভিভাবকের জাতীয় পরিচয়পত্র",
    "সাম্প্রতিক শিক্ষার্থী ও অভিভাবকের পাসপোর্ট সাইজ ছবি (৪ কপি)",
    "চিকিৎসা সনদপত্র",
    "চরিত্র সনদপত্র",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <Breadcrumb items={breadcrumbItems} />
      <div className="min-h-screen container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-6">
          <div className="inline-block">
            <h2
              className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#62ad25] to-[#1dc706] bg-clip-text text-transparent"
            >
              ভর্তি তথ্য
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#62ad25] to-[#1dc706] rounded-full mx-auto w-20"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
            কাশফুল কুরআন মাদরাসায় আগামী শিক্ষাবর্ষে ভর্তির জন্য আবেদন করুন
          </p>
        </div>

        {/* Admission Notice */}
        <InteractiveCardWrapper className="mb-12">
          <div className="bg-gradient-to-r from-[#62ad25]/10 to-[#1dc706]/10 dark:from-[#62ad25]/20 dark:to-[#1dc706]/20 backdrop-blur-sm border border-[#d4af37]/20 dark:border-[#d4af37]/30 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-[#d4af37] dark:text-[#f4d03f]" />
              <h2 className="text-2xl font-bold text-slate-800 dark:text-gray-100">
                গুরুত্বপূর্ণ ঘোষণা
              </h2>
            </div>
            <div className="space-y-2 text-slate-700 dark:text-gray-300">
              <p>• ভর্তির আবেদন শুরু: ১ই নভেম্বর, ২০২৬</p>
              <p>• আবেদনের শেষ তারিখ: ১৫ই জানুয়ারী, ২০২৬</p>
              <p>• ভর্তি পরীক্ষার তারিখ: ২০ই জানুয়ারী, ২০২৬</p>
              <p>• ক্লাস শুরু: ২৩ই জানুয়ারী, ২০২৬</p>
            </div>
          </div>
        </InteractiveCardWrapper>

        {/* Available Courses */}
        {/* <section className="mb-12">
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-8">
            উপলব্ধ কোর্স সমূহ
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <InteractiveCardWrapper key={index}>
                <div className="bg-white/70 backdrop-blur-sm border border-white/20 rounded-2xl p-6 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <GraduationCap className="w-8 h-8 text-[#2eaf1c]" />
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        course.admissionOpen
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {course.admissionOpen ? "ভর্তি চালু" : "ভর্তি বন্ধ"}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    {course.name}
                  </h3>
                  <p className="text-slate-600 mb-4">{course.description}</p>
                  <div className="space-y-2 text-sm text-slate-700">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#37d43f]" />
                      <span>সময়কাল: {course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#37d43f]" />
                      <span>আসন: {course.seats}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#37d43f]" />
                      <span>{course.eligibility}</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <p className="font-semibold text-[#37d43f]">
                      {course.fees}
                    </p>
                  </div>
                </div>
              </InteractiveCardWrapper>
            ))}
          </div>
        </section> */}

        {/* Admission Process */}
        <section className="mb-12">
          {/* <h2 className="text-3xl font-bold text-[#37d43f] text-center mb-8">
            ভর্তি প্রক্রিয়া
          </h2> */}
          <div className="max-w-4xl mx-auto">
            <InteractiveCardWrapper>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-2xl p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                      <FileText className="w-6 h-6 text-[#37d43f]" />
                      ভর্তির ধাপ সমূহ
                    </h3>
                    <div className="space-y-4">
                      {admissionSteps.map((step, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#37d43f] text-white rounded-full flex items-center justify-center font-bold">
                            {index + 1}
                          </div>
                          <p className="text-slate-700 dark:text-gray-300">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                      <BookOpen className="w-6 h-6 text-[#37d43f]" />
                      প্রয়োজনীয় কাগজপত্র
                    </h3>
                    <div className="space-y-3">
                      {requiredDocuments.map((doc, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                          <p className="text-slate-700 dark:text-gray-300">
                            {doc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </InteractiveCardWrapper>
          </div>
        </section>

        {/* Application Form & Downloads */}
        <section className="mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            <InteractiveCardWrapper>
              <div className="bg-gradient-to-br from-[#1dc706]/10 to-[#62ad25]/10 dark:from-[#1dc706]/20 dark:to-[#62ad25]/20 backdrop-blur-sm border border-[#1dc706]/20 dark:border-[#1dc706]/30 rounded-2xl p-8 text-center">
                <Download className="w-12 h-12 text-[#1dc706] dark:text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 dark:text-gray-100 mb-4">
                  আবেদনপত্র ডাউনলোড
                </h3>
                <p className="text-slate-600 mb-6">
                  ভর্তির জন্য আবেদনপত্র ডাউনলোড করুন এবং যথাযথভাবে পূরণ করুন
                </p>
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                  আবেদনপত্র ডাউনলোড করুন
                </Button>
              </div>
            </InteractiveCardWrapper>

            <InteractiveCardWrapper>
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-700/30 rounded-2xl p-8 text-center">
                <FileText className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 dark:text-gray-100 mb-4">
                  অনলাইন আবেদন
                </h3>
                <p className="text-slate-600 mb-6">
                  সরাসরি অনলাইনে ভর্তির আবেদন জমা দিন এবং দ্রুত প্রক্রিয়া
                  সম্পন্ন করুন
                </p>
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                  অনলাইন আবেদন করুন
                </Button>
              </div>
            </InteractiveCardWrapper>
          </div>
        </section>

        {/* Contact Information */}
        {/* <ContactCard /> */}

        {/* Office Hours */}
        {/* <section>
          <InteractiveCardWrapper>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-100 border border-blue-200 rounded-2xl p-8 text-center">
              <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                অফিস সময়
              </h3>
              <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <div>
                  <h4 className="font-bold text-slate-800 mb-2">
                    রবিবার - বৃহস্পতিবার
                  </h4>
                  <p className="text-slate-600">সকাল ৯:০০ - বিকাল ৫:০০</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-2">শুক্রবার</h4>
                  <p className="text-slate-600">সকাল ৯:০০ - দুপুর ১:০০</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 mt-4">
                * শনিবার ও সরকারি ছুটির দিন বন্ধ
              </p>
            </div>
          </InteractiveCardWrapper>
        </section> */}
      </div>
    </div>
  );
};

export default AdmissionPage;
