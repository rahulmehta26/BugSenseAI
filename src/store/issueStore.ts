import { create } from "zustand";

interface Issue {
  id: number;
  title: string;
  status: "Open" | "Closed";
  priority: "Low" | "Medium" | "High";
  assignee: string;
  date: string;
}

interface IssueState {
  issues: Issue[];
  selectedIssue: Issue | null;
  setIssues: (issues: Issue[]) => void;
  selectIssue: (issue: Issue) => void;
}

export const useIssueStore = create<IssueState>((set) => ({
  issues: [
    {
      id: 1,
      title: "Login Bug",
      status: "Open",
      priority: "High",
      assignee: "Rahul",
      date: "2025-09-16",
    },
    {
      id: 2,
      title: "Dashboard UI Fix",
      status: "Closed",
      priority: "Medium",
      assignee: "Aman",
      date: "2025-09-15",
    },
  ],
  selectedIssue: null,
  setIssues: (issues) => set({ issues }),
  selectIssue: (issue) => set({ selectedIssue: issue }),
}));
