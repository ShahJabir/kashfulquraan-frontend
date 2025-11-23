import { AlertCircle, Info, CheckCircle, AlertTriangle } from "lucide-react";

interface NoticeCardProps {
  title: string;
  children: React.ReactNode;
  type?: "info" | "warning" | "success" | "error";
  className?: string;
}

const noticeConfig = {
  info: {
    icon: Info,
    backgroundColor: "#e0f2fe",
    patternColor: "#0284c7",
    borderColor: "#0284c7",
    iconColor: "#0369a1",
    titleColor: "#0c4a6e",
  },
  warning: {
    icon: AlertTriangle,
    backgroundColor: "#f4d03f",
    patternColor: "#d4af37",
    borderColor: "#d4af37",
    iconColor: "#8b6914",
    titleColor: "#2c1810",
  },
  success: {
    icon: CheckCircle,
    backgroundColor: "#e8f5e8",
    patternColor: "#62ad25",
    borderColor: "#62ad25",
    iconColor: "#15b300",
    titleColor: "#2c1810",
  },
  error: {
    icon: AlertCircle,
    backgroundColor: "#fee2e2",
    patternColor: "#dc2626",
    borderColor: "#dc2626",
    iconColor: "#b91c1c",
    titleColor: "#7f1d1d",
  },
};

export const NoticeCard: React.FC<NoticeCardProps> = ({
  title,
  children,
  type = "warning",
  className = "",
}) => {
  const config = noticeConfig[type];
  const IconComponent = config.icon;

  return (
    <div className={`mb-12 ${className}`}>
      <div
        className="relative overflow-hidden rounded-2xl p-6"
        style={{
          backgroundImage: `url('/islamic-pattern.svg')`,
          backgroundRepeat: "repeat",
          backgroundSize: "50px 50px",
          backgroundColor: config.backgroundColor,
          borderColor: `${config.borderColor}40`,
        }}
      >
        {/* Card Overlay */}
        <div
          className="absolute inset-0 backdrop-blur-sm"
          style={{
            background: `linear-gradient(to right, ${config.patternColor}20, ${config.patternColor}10)`,
          }}
        ></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <IconComponent
              className="w-6 h-6"
              style={{ color: config.iconColor }}
            />
            <h2
              className="text-2xl font-bold"
              style={{ color: config.titleColor }}
            >
              {title}
            </h2>
          </div>
          <div
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-4"
            style={{ color: config.titleColor }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoticeCard;
