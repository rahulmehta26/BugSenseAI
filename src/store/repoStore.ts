import { create } from "zustand";

interface Repo {
  id: number;
  name: string;
  owner: string;
}

interface RepoState {
  repos: Repo[];
  selectedRepo: Repo | null;
  setRepos: (repos: Repo[]) => void;
  selectRepo: (repo: Repo) => void;
}

export const useRepoStore = create<RepoState>((set) => ({
  repos: [
    { id: 1, name: "BugSenseAI", owner: "rahulmehta26" },
    { id: 2, name: "DevProfileAI", owner: "rahulmehta26" },
  ],
  selectedRepo: null,
  setRepos: (repos) => set({ repos }),
  selectRepo: (repo) => set({ selectedRepo: repo }),
}));
