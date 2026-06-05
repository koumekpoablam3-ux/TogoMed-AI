import { create } from 'zustand';
import type {
  User,
  Diagnostic,
  AppNotification,
  ChatMessage,
  ViewType,
  Language,
  SymptomEntry,
  AIDiagnosticResult,
} from '@/types';

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;

  // Navigation
  currentView: ViewType;
  previousView: ViewType | null;
  setCurrentView: (view: ViewType) => void;
  goBack: () => void;

  // Language
  language: Language;
  setLanguage: (lang: Language) => void;

  // Diagnostics
  diagnostics: Diagnostic[];
  setDiagnostics: (diagnostics: Diagnostic[]) => void;
  addDiagnostic: (diagnostic: Diagnostic) => void;
  lastDiagnostic: AIDiagnosticResult | null;
  setLastDiagnostic: (result: AIDiagnosticResult | null) => void;

  // Symptoms
  symptoms: SymptomEntry[];
  toggleSymptom: (id: string) => void;
  setSymptoms: (symptoms: SymptomEntry[]) => void;
  freeSymptoms: string;
  setFreeSymptoms: (text: string) => void;

  // Chat
  chatMessages: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;
  isChatLoading: boolean;
  setChatLoading: (loading: boolean) => void;

  // Notifications
  notifications: AppNotification[];
  setNotifications: (notifications: AppNotification[]) => void;
  markAsRead: (id: string) => void;
  unreadCount: number;

  // UI
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;

  // Emergency
  isEmergency: boolean;
  setIsEmergency: (emergency: boolean) => void;
  emergencySymptoms: string[];
}

const defaultSymptoms: SymptomEntry[] = [
  { id: 'fever', label: 'Fièvre', value: false },
  { id: 'cough', label: 'Toux', value: false },
  { id: 'headache', label: 'Maux de tête', value: false },
  { id: 'fatigue', label: 'Fatigue', value: false },
  { id: 'nausea', label: 'Nausées', value: false },
  { id: 'jointPain', label: 'Douleurs articulaires', value: false },
];

export const useAppStore = create<AppState>((set, get) => ({
  // ── Auth ──────────────────────────────────────────────
  user: { id: 'user-1', nom: 'Utilisateur', prenom: 'TogoMed', email: 'user@togomed.tg', telephone: '+228 90 00 00 00', dateCreation: new Date().toISOString() },
  isAuthenticated: true,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: user !== null,
    }),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
      currentView: 'login',
      diagnostics: [],
      notifications: [],
      chatMessages: [],
      lastDiagnostic: null,
      symptoms: defaultSymptoms,
      freeSymptoms: '',
      isEmergency: false,
    }),

  // ── Navigation ───────────────────────────────────────
  currentView: 'dashboard',
  previousView: null,

  setCurrentView: (view) =>
    set((state) => ({
      previousView: state.currentView,
      currentView: view,
    })),

  goBack: () =>
    set((state) => ({
      currentView: state.previousView ?? 'dashboard',
      previousView: null,
    })),

  // ── Language ──────────────────────────────────────────
  language: 'fr',

  setLanguage: (lang) => set({ language: lang }),

  // ── Diagnostics ───────────────────────────────────────
  diagnostics: [],

  setDiagnostics: (diagnostics) => set({ diagnostics }),

  addDiagnostic: (diagnostic) =>
    set((state) => ({
      diagnostics: [diagnostic, ...state.diagnostics],
    })),

  lastDiagnostic: null,

  setLastDiagnostic: (result) => set({ lastDiagnostic: result }),

  // ── Symptoms ──────────────────────────────────────────
  symptoms: defaultSymptoms,

  toggleSymptom: (id) =>
    set((state) => ({
      symptoms: state.symptoms.map((s) =>
        s.id === id ? { ...s, value: !s.value } : s
      ),
    })),

  setSymptoms: (symptoms) => set({ symptoms }),

  freeSymptoms: '',

  setFreeSymptoms: (text) => set({ freeSymptoms: text }),

  // ── Chat ──────────────────────────────────────────────
  chatMessages: [],

  addChatMessage: (message) =>
    set((state) => ({
      chatMessages: [...state.chatMessages, message],
    })),

  clearChat: () => set({ chatMessages: [] }),

  isChatLoading: false,

  setChatLoading: (loading) => set({ isChatLoading: loading }),

  // ── Notifications ───────────────────────────────────
  notifications: [],

  setNotifications: (notifications) => set({ notifications }),

  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, lu: true } : n
      ),
    })),

  get unreadCount() {
    return get().notifications.filter((n) => !n.lu).length;
  },

  // ── UI ───────────────────────────────────────────────
  isLoading: false,

  setLoading: (loading) => set({ isLoading: loading }),

  sidebarOpen: true,

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  // ── Emergency ────────────────────────────────────────
  isEmergency: false,

  setIsEmergency: (emergency) => set({ isEmergency: emergency }),

  emergencySymptoms: [
    'difficulté respiratoire',
    'convulsions',
    'fièvre très élevée',
    'saignement',
    'douleur thoracique',
    'perte de conscience',
    'respiration difficile',
    'saignement abondant',
    'douleur à la poitrine',
    'évanouissement',
  ],
}));
