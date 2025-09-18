import {
  IconAlertTriangle,
  IconBug,
  IconCircleCheck,
  IconClock,
} from "@tabler/icons-react";

export const getSummaryData = (issues: any[]) => {
  return [
    {
      title: "Total Bugs",
      value: issues.length,
      icon: IconBug,
      color: "text-neon-green",
    },
    {
      title: "High Priority",
      value: issues.filter((i) => i.priority === "High").length,
      icon: IconAlertTriangle,
      color: "text-red-400",
    },
    {
      title: "Open Issues",
      value: issues.filter((i) => i.status === "Open").length,
      icon: IconClock,
      color: "text-yellow-400",
    },
    {
      title: "Resolved",
      value: issues.filter((i) => i.status === "Closed").length,
      icon: IconCircleCheck,
      color: "text-green-400",
    },
  ];
};

export const logEntries = [
  {
    time: "14:32:45",
    type: "AI",
    message: "Scanning repository for vulnerabilities...",
  },
  {
    time: "14:32:48",
    type: "INFO",
    message: "High priority bug detected in auth.js:45",
  },
  {
    time: "14:32:52",
    type: "SUGGESTION",
    message: "Add null check in line 45",
  },
  {
    time: "14:33:01",
    type: "AI",
    message: "Performance issue identified in data processing",
  },
  {
    time: "14:33:15",
    type: "INFO",
    message: "Code smell detected: Long method in utils.js",
  },
  {
    time: "14:33:28",
    type: "SUGGESTION",
    message: "Consider breaking down method into smaller functions",
  },
];

export const issues = [
  {
    id: 1,
    title: "Null pointer exception in user authentication",
    status: "open",
    priority: "high",
    assignee: "John Doe",
    date: "2025-01-20",
  },
  {
    id: 2,
    title: "Memory leak in data processing module",
    status: "in-progress",
    priority: "medium",
    assignee: "Jane Smith",
    date: "2025-01-19",
  },
  {
    id: 3,
    title: "UI rendering issue on mobile devices",
    status: "resolved",
    priority: "low",
    assignee: "Mike Johnson",
    date: "2025-01-18",
  },
];

export const aiSuggestions = [
  {
    type: "Critical Fix",
    message: "Add input validation to prevent SQL injection in login form",
    priority: "high",
  },
  {
    type: "Performance",
    message: "Optimize database queries to reduce response time by 40%",
    priority: "medium",
  },
  {
    type: "Security",
    message: "Update dependencies to patch known vulnerabilities",
    priority: "high",
  },
  {
    type: "Code Quality",
    message: "Refactor duplicated code in payment processing modules",
    priority: "low",
  },
];

export const getStatusColor = (status: string) => {
  switch (status) {
    case "open":
      return "text-red-400 bg-red-400/10";
    case "in-progress":
      return "text-yellow-400 bg-yellow-400/10";
    case "resolved":
      return "text-neon-green bg-neon-green/10";
    default:
      return "text-terminal-dim bg-terminal-dim/10";
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "text-red-400";
    case "medium":
      return "text-yellow-400";
    case "low":
      return "text-neon-green";
    default:
      return "text-terminal-dim";
  }
};
