"use client";
import { useState, useEffect } from "react";

export default function ScrollProgressBar({ containerId }: { containerId: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const handleScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      const value = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setProgress(value);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [containerId]);

  return (
    <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden mt-1">
      <div
        className="h-1 bg-green-600 transition-all duration-200"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
