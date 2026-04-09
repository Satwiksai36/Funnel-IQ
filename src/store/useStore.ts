import { create } from 'zustand';

export type Severity = 'low' | 'medium' | 'high';
export type Status = 'done' | 'pending';

export interface Insight {
  id: string;
  message: string;
  severity: Severity;
  actionVerb: string;
  status: Status;
}

export interface FunnelData {
  spend: number;
  visitors: number;
  leads: number;
  conversions: number;
  revenue: number;
}

export interface Note {
  id: string;
  text: string;
  createdAt: string;
}

export interface User {
  email: string;
  name?: string;
}


interface AppState {
  funnelData: FunnelData;
  insights: Insight[];
  notes: Note[];
  user: User | null;
  markInsightDone: (id: string) => void;
  addNote: (text: string) => void;
  setUser: (user: User | null) => void;
}

export const useStore = create<AppState>((set) => ({
  funnelData: {
    spend: 45000,
    visitors: 12500,
    leads: 850,
    conversions: 120,
    revenue: 68000,
  },
  insights: [
    {
      id: '1',
      message: "Pause Campaign A (high spend, low conversion)",
      severity: 'high',
      actionVerb: 'Pause',
      status: 'pending',
    },
    {
      id: '2',
      message: "Optimize landing page form",
      severity: 'medium',
      actionVerb: 'Optimize',
      status: 'pending',
    },
    {
      id: '3',
      message: "Increase budget on Campaign B",
      severity: 'low',
      actionVerb: 'Scale',
      status: 'pending',
    },
  ],
  notes: [],
  markInsightDone: (id) =>
    set((state) => ({
      insights: state.insights.map((insight) =>
        insight.id === id ? { ...insight, status: 'done' } : insight
      ),
    })),
  addNote: (text) =>
    set((state) => ({
      notes: [
        ...state.notes,
        { id: Date.now().toString(), text, createdAt: new Date().toISOString() },
      ],
    })),
  user: null,
  setUser: (user) => set({ user }),
}));
