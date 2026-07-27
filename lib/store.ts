import { create } from "zustand";
import { persist } from "zustand/middleware";

type Language = "id" | "en";
type Theme = "light" | "dark" | "system";

// ─── Auth store ────────────────────────────────────────────────────────────
interface AuthUser {
  name: string;
  email: string;
  plan: "free" | "pro" | "team";
}

interface AuthStore {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: "luminary-auth-store" }
  )
);

interface AppStore {
  language: Language;
  theme: Theme;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: Theme) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      language: "id",
      theme: "system",
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "luminary-app-store",
    }
  )
);

// ─── Content Assistant store ───────────────────────────────────────────────
interface ContentItem {
  id: string;
  prompt: string;
  result: string;
  tone: string;
  type: string;
  createdAt: Date;
}

interface ContentStore {
  history: ContentItem[];
  addItem: (item: ContentItem) => void;
  clearHistory: () => void;
}

export const useContentStore = create<ContentStore>()(
  persist(
    (set) => ({
      history: [],
      addItem: (item) =>
        set((state) => ({ history: [item, ...state.history].slice(0, 20) })),
      clearHistory: () => set({ history: [] }),
    }),
    { name: "luminary-content-store" }
  )
);

// ─── Storytelling store ────────────────────────────────────────────────────
interface StoryItem {
  id: string;
  title: string;
  type: "character" | "plot" | "world";
  prompt: string;
  result: string;
  createdAt: Date;
}

interface StoryStore {
  items: StoryItem[];
  addItem: (item: StoryItem) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
}

export const useStoryStore = create<StoryStore>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({ items: [item, ...state.items].slice(0, 20) })),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      clearAll: () => set({ items: [] }),
    }),
    { name: "luminary-story-store" }
  )
);

// ─── Ideation store ────────────────────────────────────────────────────────
interface IdeaItem {
  id: string;
  topic: string;
  ideas: string[];
  createdAt: Date;
}

interface IdeationStore {
  board: IdeaItem[];
  addIdea: (item: IdeaItem) => void;
  removeIdea: (id: string) => void;
  clearBoard: () => void;
}

export const useIdeationStore = create<IdeationStore>()(
  persist(
    (set) => ({
      board: [],
      addIdea: (item) =>
        set((state) => ({ board: [item, ...state.board].slice(0, 30) })),
      removeIdea: (id) =>
        set((state) => ({ board: state.board.filter((i) => i.id !== id) })),
      clearBoard: () => set({ board: [] }),
    }),
    { name: "luminary-ideation-store" }
  )
);
