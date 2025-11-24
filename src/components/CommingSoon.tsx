"use client";
import React from "react";
import { Button } from "./ui/button";
import Link from "next/link";
import Lottie from "lottie-react";
import comingsoon from "../../public/coming soon.json";

const CommingSoon = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900">
      <Button asChild className="mt-10">
        <Link href="/">Go back home</Link>
      </Button>
      <Lottie animationData={comingsoon} loop={true} className="w-1/2" />
    </div>
  );
};

export default CommingSoon;
