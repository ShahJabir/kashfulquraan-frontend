import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface NormalCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  headerColor?: "green" | "gold" | "brown" | "blue";
  className?: string;
  patternIntensity?: "light" | "medium" | "strong";
  showPattern?: boolean;
}

const headerColorClasses = {
  green: "bg-gradient-to-r from-[#62ad25] to-[#15b300]",
  gold: "bg-gradient-to-r from-[#d4af37] to-[#f4d03f]",
  brown: "bg-gradient-to-r from-[#8b6914] to-[#d4af37]",
  blue: "bg-gradient-to-r from-[#2563eb] to-[#3b82f6]",
};

const patternIntensityClasses = {
  light: "from-white/80 to-white/60 dark:from-gray-900/80 dark:to-gray-900/60",
  medium: "from-white/60 to-white/40 dark:from-gray-900/60 dark:to-gray-900/40",
  strong: "from-white/40 to-white/20 dark:from-gray-900/40 dark:to-gray-900/20",
};

export const NormalCard: React.FC<NormalCardProps> = ({
  title,
  description,
  children,
  headerColor = "green",
  className = "",
  patternIntensity = "medium",
  showPattern = true,
  ...props
}) => {
  const cardStyle = showPattern
    ? {
        backgroundImage: `url('/islamic-pattern.svg')`,
        backgroundRepeat: "repeat",
        backgroundSize: "50px 50px",
        backgroundColor: "#f2e9d3",
      }
    : {};

  return (
    <Card
      className={cn(
        "relative overflow-hidden dark:bg-gray-800 dark:border-gray-700",
        className
      )}
      style={cardStyle}
      {...props}
    >
      {/* Card Overlay for better text readability */}
      {showPattern && (
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-r backdrop-blur-sm",
            patternIntensityClasses[patternIntensity]
          )}
        ></div>
      )}

      {/* Header */}
      <CardHeader
        className={cn(
          "text-center text-white rounded-t-xl p-3 relative z-10",
          headerColorClasses[headerColor]
        )}
      >
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        {description && (
          <CardDescription className="text-white/90 text-sm">
            {description}
          </CardDescription>
        )}
      </CardHeader>

      {/* Content */}
      <CardContent className="p-6 relative z-10 dark:text-gray-200">
        {children}
      </CardContent>
    </Card>
  );
};

export default NormalCard;
