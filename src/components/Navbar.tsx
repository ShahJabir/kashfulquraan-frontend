"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="mx-auto w-full max-w-full bg-gray-100">
      {/* Top Section */}
      <div className="px-4 py-4 md:py-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Logo />
            </Link>
          </div>

          {/* Center - Title */}
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-900">
              কাশফুল কুরআন 
              <br />
              শহীদিয়া বালিকা মাদরাসা
            </h1>
            <p className="text-sm md:text-base text-gray-600 mt-1">
              Kashful Quran Institute
            </p>
            <p className="text-xs md:text-sm text-gray-500 mt-1">
              ঠিকানা | যোগাযোগ:
            </p>
          </div>

          {/* Right - Buttons */}
          <div className="flex gap-3 items-center flex-shrink-0">
            <Link
              href="/login"
              className=" md:block text-gray-700 hover:text-green-700"
            >
              লগইন
            </Link>
            <Button className="bg-green-600 text-white hover:bg-green-700 px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base">
              এডমিশন
              <span className="bg-white rounded-full p-1 ml-1">
                <ArrowUpRight className="h-3 w-3 md:h-4 md:w-4 text-green-600" />
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Nav Links Section */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex justify-between items-center py-3">
            <span className="font-semibold text-gray-700">মেনু</span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex gap-6 lg:gap-8 text-base lg:text-lg font-semibold text-gray-700 justify-center py-4">
            <Link href="/" className="hover:text-green-700 transition-colors">
              হোম
            </Link>

            {/* পরিচিতি Dropdown */}
            <div className="relative group">
              <Link
                href="/about"
                className="hover:text-green-700 transition-colors"
              >
                পরিচিতি
              </Link>
              <div className="absolute left-0 top-full w-56 bg-white shadow-lg border rounded-md z-50 hidden group-hover:block">
                <ul className="flex flex-col text-sm">
                  <li>
                    <Link
                      href="/about/overview"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      এক নজরে মাদরাসা
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/chairman"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      চেয়ারম্যানের বাণী
                    </Link>
                  </li>
                  {/* <li>
                    <Link
                      href="/about/mission"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      লক্ষ্য ও উদ্দেশ্য
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      href="/about/features"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      বৈশিষ্ট্য
                    </Link>
                  </li>
                  {/* <li>
                    <Link
                      href="/about/plan"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      প্রতিষ্ঠার পরিকল্পনা
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      href="/about/committee"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      কমিটির তথ্য
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/teachers"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      শিক্ষক মন্ডলীর তথ্য
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/staff"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      কর্মকর্তা কর্মচারী
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* বিভাগ Dropdown */}
            <div className="relative group">
              <Link
                href="/division"
                className="hover:text-green-700 transition-colors"
              >
                বিভাগ
              </Link>
              <div className="absolute left-0 top-full w-56 bg-white shadow-lg border rounded-md z-50 hidden group-hover:block">
                <ul className="flex flex-col text-sm">
                  <li className="relative group/hifz">
                    <Link
                      href="/division/hifz"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      হিফয বিভাগ
                      <ArrowRight className="w-4 h-4 inline-block float-right mt-1" />
                    </Link>
                    <div className="absolute left-full top-0 w-56 bg-white shadow-lg border rounded-md z-50 hidden group-hover/hifz:block">
                      <ul className="flex flex-col text-sm">
                        <li>
                          <Link
                            href="/division/hifz/nurani"
                            className="block px-4 py-2 hover:bg-green-100"
                          >
                            নূরাণী মক্তব বিভাগ
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/hifz/nazrana"
                            className="block px-4 py-2 hover:bg-green-100"
                          >
                            নাজরানা বিভাগ
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/hifz/shunani"
                            className="block px-4 py-2 hover:bg-green-100"
                          >
                            শুনানি বিভাগ
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>

                  <li className="relative group/kitab">
                    <Link
                      href="/division/kitab"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      কিতাব বিভাগ
                      <ArrowRight className="w-4 h-4 inline-block float-right mt-1" />
                    </Link>
                    <div className="absolute left-full top-0 w-56 bg-white shadow-lg border rounded-md z-50 hidden group-hover/kitab:block">
                      <ul className="flex flex-col text-sm">
                        <li>
                          <Link
                            href="/division/kitab/curriculum"
                            className="block px-4 py-2 hover:bg-green-100"
                          >
                            আমাদের পাঠ্যক্রম
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/kitab/rules"
                            className="block px-4 py-2 hover:bg-green-100"
                          >
                            নিয়মাবলী
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/kitab/class-teachers"
                            className="block px-4 py-2 hover:bg-green-100"
                          >
                            শ্রেণী শিক্ষকের তালিকা
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/kitab/classification"
                            className="block px-4 py-2 hover:bg-green-100"
                          >
                            শ্রেণীবিন্যাস ও তথ্য 
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/kitab/exams"
                            className="block px-4 py-2 hover:bg-green-100"
                          >
                            পরিক্ষা
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* ভর্তি Dropdown */}
            <div className="relative group">
              <Link
                href="/admission"
                className="hover:text-green-700 transition-colors"
              >
                ভর্তি
              </Link>
              <div className="absolute left-0 top-full w-56 bg-white shadow-lg border rounded-md z-50 hidden group-hover:block">
                <ul className="flex flex-col text-sm">
                  <li>
                    <Link
                      href="/admission/rules"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      ভর্তি সংক্রান্ত নিয়মাবলী
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/admission/cancel"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      ভর্তি বাতিল
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <Link
              href="/fees"
              className="hover:text-green-700 transition-colors"
            >
              মাদরাসার ফী
            </Link>

            {/* আবাসন Dropdown */}
            <div className="relative group">
              <Link
                href="/address"
                className="hover:text-green-700 transition-colors"
              >
                আবাসন
              </Link>
              <div className="absolute left-0 top-full w-56 bg-white shadow-lg border rounded-md z-50 hidden group-hover:block">
                <ul className="flex flex-col text-sm">
                  <li>
                    <Link
                      href="/address/residential"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      আবাসিক
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/address/non-residential"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      অনাবাসিক
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/address/daycare"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      ডে-কেয়ার
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <Link
              href="/media"
              className="hover:text-green-700 transition-colors"
            >
              মিডিয়া
            </Link>
            <Link
              href="/contact"
              className="hover:text-green-700 transition-colors"
            >
              যোগাযোগ
            </Link>
          </div>

          {/* Mobile Nav Links */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col gap-2 text-base font-semibold text-gray-700">
                <Link href="/" className="px-4 py-2 hover:bg-gray-100 rounded">
                  হোম
                </Link>

                <details className="group">
                  <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                    পরিচিতি
                  </summary>
                  <div className="ml-4 mt-1 flex flex-col gap-1 text-sm">
                    <Link
                      href="/about/overview"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      এক নজরে মাদরাসা
                    </Link>
                    <Link
                      href="/about/chairman"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      চেয়ারম্যানের বাণী
                    </Link>
                    {/* <Link
                      href="/about/mission"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      লক্ষ্য ও উদ্দেশ্য
                    </Link> */}
                    <Link
                      href="/about/features"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      বৈশিষ্ট্য
                    </Link>
                    {/* <Link
                      href="/about/plan"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      প্রতিষ্ঠার পরিকল্পনা
                    </Link> */}
                    <Link
                      href="/about/committee"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      কমিটির তথ্য
                    </Link>
                    <Link
                      href="/about/teachers"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      শিক্ষক মন্ডলীর তথ্য
                    </Link>
                    <Link
                      href="/about/staff"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      কর্মকর্তা কর্মচারী
                    </Link>
                  </div>
                </details>

                <details className="group">
                  <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                    বিভাগ
                  </summary>
                  <div className="ml-4 mt-1 flex flex-col gap-1 text-sm">
                    <details className="group/hifz">
                      <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                        হিফয বিভাগ
                      </summary>
                      <div className="ml-4 mt-1 flex flex-col gap-1">
                        <Link
                          href="/division/hifz/nurani"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          নূরাণী মক্তব বিভাগ
                        </Link>
                        <Link
                          href="/division/hifz/nazrana"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          নাজরানা বিভাগ
                        </Link>
                        <Link
                          href="/division/hifz/shunani"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          শুনানি বিভাগ
                        </Link>
                      </div>
                    </details>

                    <details className="group/kitab">
                      <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                        কিতাব বিভাগ
                      </summary>
                      <div className="ml-4 mt-1 flex flex-col gap-1">
                        <Link
                          href="/division/kitab/curriculum"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          আমাদের পাঠ্যক্রম
                        </Link>
                        <Link
                          href="/division/kitab/rules"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          নিয়মাবলী
                        </Link>
                        <Link
                          href="/division/kitab/class-teachers"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          শ্রেণী শিক্ষকের তালিকা
                        </Link>
                        <Link
                          href="/division/kitab/classification"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          শ্রেণীবিন্যাস ও তথ্য 
                        </Link>
                        <Link
                          href="/division/kitab/exams"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          পরিক্ষা
                        </Link>
                      </div>
                    </details>
                  </div>
                </details>

                <details className="group">
                  <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                    ভর্তি
                  </summary>
                  <div className="ml-4 mt-1 flex flex-col gap-1 text-sm">
                    <Link
                      href="/admission/rules"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      ভর্তি সংক্রান্ত নিয়মাবলী
                    </Link>
                    <Link
                      href="/admission/cancel"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      ভর্তি বাতিল
                    </Link>
                  </div>
                </details>

                <Link
                  href="/fees"
                  className="px-4 py-2 hover:bg-gray-100 rounded"
                >
                  মাদরাসার ফী
                </Link>

                <details className="group">
                  <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                    আবাসন
                  </summary>
                  <div className="ml-4 mt-1 flex flex-col gap-1 text-sm">
                    <Link
                      href="/address/residential"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      আবাসিক
                    </Link>
                    <Link
                      href="/address/non-residential"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      অনাবাসিক
                    </Link>
                    <Link
                      href="/address/daycare"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      ডে-কেয়ার
                    </Link>
                  </div>
                </details>

                <Link
                  href="/media"
                  className="px-4 py-2 hover:bg-gray-100 rounded"
                >
                  মিডিয়া
                </Link>
                <Link
                  href="/contact"
                  className="px-4 py-2 hover:bg-gray-100 rounded"
                >
                  যোগাযোগ
                </Link>
                <Link
                  href="/login"
                  className="px-4 py-2 hover:bg-gray-100 rounded"
                >
                  লগইন
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
