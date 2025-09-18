import {
  IconBrain,
  IconCircleCheck,
  IconCpu,
  IconDatabase,
  IconTerminal,
} from "@tabler/icons-react";

export const loadingSteps = [
  {
    text: ">_ Initializing AI Engine...",
    type: "command",
    icon: IconTerminal,
    delay: 0,
  },
  {
    text: "[INFO] Fetching repo data...",
    type: "info",
    icon: IconDatabase,
    delay: 800,
  },
  {
    text: "[AI] Running analysis...",
    type: "ai",
    icon: IconBrain,
    delay: 1600,
  },
  {
    text: "[SYSTEM] Processing vulnerabilities...",
    type: "system",
    icon: IconCpu,
    delay: 2400,
  },
  {
    text: "[DONE] Preparing Dashboard...",
    type: "done",
    icon: IconCircleCheck,
    delay: 3200,
  },
];

export const getTypeColor = (type: string) => {
  switch (type) {
    case "command":
      return "text-neon-green";
    case "info":
      return "text-blue-400";
    case "ai":
      return "text-neon-teal";
    case "system":
      return "text-yellow-400";
    case "done":
      return "text-neon-green";
    default:
      return "text-terminal-text";
  }
};
