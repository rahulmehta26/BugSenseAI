import { create } from "zustand";

interface AISuggestion {
  id: number;
  text: string;
  priority: "Low" | "Medium" | "High";
}

interface AISuggestionsState {
  aiSuggestions: AISuggestion[];
  setSuggestions: (suggestions: AISuggestion[]) => void;
}

export const useAISuggestionsStore = create<AISuggestionsState>((set) => ({
  aiSuggestions: [
    { id: 1, text: "Add null check in Login.js", priority: "High" },
    { id: 2, text: "Optimize API calls in Dashboard", priority: "Medium" },
  ],
  setSuggestions: (aiSuggestions) => set({ aiSuggestions }),
}));
