"use client";
import React from "react";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Logo from "./Logo";

const Navbar = () => {
  return (
    <div className="mx-auto w-full max-w-full px-4 py-2 md:py-3 bg-gray-100">
      {/* Top Section */}
      <div className="mb-3 md:px-35 text-black flex justify-between items-center">
        <div>
          <h1 className=" text-xl md:text-2xl font-bold">কাশফুল কুরআন ইনস্টিটিউট</h1>
        </div>
        {/* Logo Section */}
        <Logo />
        <div className="flex gap-2 md:gap-8 items-center">
          <Link href="/login">লগইন</Link>
          <Button className="bg-green-600 text-white hover:bg-green-700 md:px-4 md:py-5 px-2 py-3 rounded-full">
            এডমিশন
            <span className="bg-white rounded-full p-1">
              <ArrowUpRight className="h-4 w-4 text-green-600" />
            </span>
          </Button>
        </div>
      </div>

      {/* Nav Links */}
      <div className="mt-1 md:px-69 flex gap-1 md:gap-1 text-sm md:text-lg font-bold text-gray-600 justify-around">
        <Link href="/" className="hover:text-green-700">
          হোম
        </Link>

        {/* পরিচিতি Dropdown */}
        <div className="relative group">
          <Link href="/about" className="hover:text-green-700">
            পরিচিতি
          </Link>

          {/* dropdown */}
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
                  চেয়ারম্যানের বাণী
                </Link>
              </li>
              <li>
                <Link
                  href="/about/mission"
                  className="block px-4 py-2 hover:bg-green-100"
                >
                  লক্ষ্য ও উদ্দেশ্য
                </Link>
              </li>
              <li>
                <Link
                  href="/about/features"
                  className="block px-4 py-2 hover:bg-green-100"
                >
                  বৈশিষ্ট্য
                </Link>
              </li>
              <li>
                <Link
                  href="/about/plan"
                  className="block px-4 py-2 hover:bg-green-100"
                >
                  প্রতিষ্ঠার পরিকল্পনা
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

        {/* জেনারেল বিভাগ Dropdown */}
        <div className="relative group">
          <Link href="/division" className="hover:text-green-700">
            বিভাগ
          </Link>
          <div className="absolute left-0 top-full w-56 bg-white shadow-lg border rounded-md z-50 hidden group-hover:block">
            <ul className="flex flex-col text-sm">
              {/* First Item in the Dropdown: হিফয বিভাগ */}
              <li className="relative group/hifz">
                <Link
                  href="/division/hifz"
                  className="block px-4 py-2 hover:bg-green-100"
                >
                  হিফয বিভাগ
                  <ArrowRight className="w-4 h-4 inline-block ml-22" />
                </Link>
                {/* Nested dropdown for হিফয বিভাগ */}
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

              {/* Second Item in the Dropdown: কিতাব বিভাগ */}
              <li className="relative group/kitab">
                <Link
                  href="/division/kitab"
                  className="block px-4 py-2 hover:bg-green-100"
                >
                  কিতাব বিভাগ
                  <ArrowRight className="w-4 h-4 inline-block ml-21" />
                </Link>
                {/* Nested dropdown for কিতাব বিভাগ */}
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
                        নিয়মাবলী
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
                        href="/division/kitab/class-routine"
                        className="block px-4 py-2 hover:bg-green-100"
                      >
                        ক্লাস রুটিন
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

        <Link href="/admission" className="hover:text-green-700">
          ভর্তি
        </Link>
        <Link href="/address" className="hover:text-green-700">
          আবাসন
        </Link>
        <Link href="/about/features" className="hover:text-green-700">
          বৈশিষ্ট্য
        </Link>
        <Link href="/media" className="hover:text-green-700">
          মিডিয়া
        </Link>
        <Link href="/contact" className="hover:text-green-700">
          যোগাযোগ
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
