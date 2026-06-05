export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  dateCreation: string;
}

export interface Diagnostic {
  id: string;
  userId: string;
  symptomes: string;
  type: 'text' | 'photo';
  resultat: string;
  confiance: number;
  gravite: 'faible' | 'moderee' | 'grave' | 'critique';
  recommandation: string;
  date: string;
}

export interface HealthCenter {
  id: string;
  nom: string;
  adresse: string;
  latitude: number;
  longitude: number;
  telephone?: string;
  type: 'hospital' | 'clinique' | 'pharmacie' | 'dispensaire';
}

export interface AppNotification {
  id: string;
  userId: string;
  titre: string;
  contenu: string;
  lu: boolean;
  date: string;
}

export interface SymptomEntry {
  id: string;
  label: string;
  value: boolean;
}

export interface AIDiagnosticResult {
  maladie: string;
  confiance: number;
  gravite: 'faible' | 'moderee' | 'grave' | 'critique';
  recommandation: string;
  details?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export type ViewType =
  | 'login'
  | 'register'
  | 'dashboard'
  | 'diagnostic-text'
  | 'diagnostic-photo'
  | 'chatbot'
  | 'history'
  | 'map'
  | 'notifications'
  | 'settings'
  | 'profile'
  | 'emergency';

export type Language = 'fr' | 'en' | 'ee' | 'kab';
