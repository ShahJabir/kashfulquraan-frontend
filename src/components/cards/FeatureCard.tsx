import Image from "next/image";
import Link from "next/link";
import { FeatureCard as FeatureCardType } from "@/types/feature";
import { InteractiveCardWrapper } from "./InteractiveCardWrapper";

interface FeatureCardProps {
  card: FeatureCardType;
  className?: string;
}

export function FeatureCard({ card, className = "" }: FeatureCardProps) {
  return (
    <InteractiveCardWrapper className={className}>
      {/* Background with optional color */}
      <div
        className={`absolute inset-0 ${
          card.bgColor || "bg-gray-900"
        } opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
        style={
          card.bgColor?.startsWith("#") ? { backgroundColor: card.bgColor } : {}
        }
      />

      {/* Content Container */}
      <div className="relative h-full flex flex-col p-1 md:p-4">
        {/* Image Section */}
        <div className="relative h-48 overflow-hidden rounded-lg">
          <Image
            src={card.image.src}
            alt={card.image.alt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-green-500 dark:group-hover:text-green-400 transition-colors duration-200">
              {card.title}
            </h3>
            {card.description && (
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {card.description}
              </p>
            )}
          </div>

          {/* CTA Button */}
          <Link
            href={card.cta.href}
            className="inline-flex items-center text-[#62ad25] dark:text-green-400 hover:text-[#15b300] dark:hover:text-green-300 font-medium text-sm group/cta transition-colors duration-200"
          >
            <span className="mr-2">{card.cta.text}</span>
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center group-hover/cta:bg-green-600 transition-colors duration-200">
              <svg
                className="w-3 h-3 text-white transform group-hover/cta:translate-x-0.5 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </InteractiveCardWrapper>
  );
}
