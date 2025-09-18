import {
  IconBrain,
  IconBug,
  IconEye,
  IconTrendingUp,
  type IconProps,
} from "@tabler/icons-react";
import type React from "react";

interface Features {
  icon: React.ElementType<IconProps>;
  title: string;
  description: string;
}

export const features: Features[] = [
  {
    icon: IconBug,
    title: "AI Bug Tracking",
    description: "Intelligent bug detection and categorization",
  },
  {
    icon: IconBrain,
    title: "Smart Suggestions",
    description: "AI-powered fix recommendations",
  },
  {
    icon: IconEye,
    title: "Real-time Logs",
    description: "Live monitoring and analysis",
  },
  {
    icon: IconTrendingUp,
    title: "Developer Insights",
    description: "Performance metrics and trends",
  },
];
