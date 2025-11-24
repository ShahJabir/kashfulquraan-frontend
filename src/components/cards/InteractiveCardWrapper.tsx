"use client";
import { useState, useRef, MouseEvent, ReactNode } from "react";

interface InteractiveCardWrapperProps {
  children: ReactNode;
  className?: string;
}

export function InteractiveCardWrapper({
  children,
  className = "",
}: InteractiveCardWrapperProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative group cursor-pointer ${className}`}
      style={{
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        transition: "transform 0.3s ease-out",
      }}
    >
      {/* Glowing Background Effect */}
      <div
        className="absolute -inset-0.5 bg-gradient-to-r from-[#62ad25] via-[#4dbe18] to-[#15b300] rounded-2xl blur-sm opacity-0 group-hover:opacity-75 transition-opacity duration-500"
        style={{
          background: isHovered
            ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.8) 0%, rgba(244, 208, 63, 0.6) 25%, rgba(212, 175, 55, 0.4) 50%, transparent 70%)`
            : undefined,
        }}
      />

      {/* Card Content */}
      <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700">
        {/* Mouse Tracking Light Effect */}
        <div
          className="absolute pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(circle 120px at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.15) 0%, transparent 70%)`,
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
          }}
        />

        {/* Subtle Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "20px 20px",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-20">{children}</div>
      </div>
    </div>
  );
}
