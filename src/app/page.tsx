'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import AuthScreen from '@/components/togomed/AuthScreen';
import DashboardView from '@/components/togomed/DashboardView';
import DiagnosticTextView from '@/components/togomed/DiagnosticTextView';
import DiagnosticPhotoView from '@/components/togomed/DiagnosticPhotoView';
import ChatbotView from '@/components/togomed/ChatbotView';
import HistoryView from '@/components/togomed/HistoryView';
import MapView from '@/components/togomed/MapView';
import NotificationsView from '@/components/togomed/NotificationsView';
import SettingsView from '@/components/togomed/SettingsView';
import LoadingScreen from '@/components/togomed/LoadingScreen';
import Header from '@/components/togomed/Header';
import BottomNav from '@/components/togomed/BottomNav';
import EmergencyBanner from '@/components/togomed/EmergencyBanner';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export default function Home() {
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const currentView = useAppStore((s) => s.currentView);
  const user = useAppStore((s) => s.user);
  const setCurrentView = useAppStore((s) => s.setCurrentView);
  const setDiagnostics = useAppStore((s) => s.setDiagnostics);
  const [appReady, setAppReady] = useState(false);

  // Check saved session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('togomed_user');
    const savedLang = localStorage.getItem('togomed_lang');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        const { setUser, setLanguage } = useAppStore.getState();
        setUser(userData);
        if (savedLang) setLanguage(savedLang as 'fr' | 'en' | 'ee' | 'kab');
      } catch {
        localStorage.removeItem('togomed_user');
      }
    }
    // Simulate splash screen
    const timer = setTimeout(() => setAppReady(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Persist user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('togomed_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('togomed_user');
    }
  }, [user]);

  // Persist language
  useEffect(() => {
    const lang = useAppStore.getState().language;
    localStorage.setItem('togomed_lang', lang);
  }, [currentView]);

  // Load user diagnostics on login
  const loadDiagnostics = useCallback(async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/diagnostics?userId=${user.id}`);
      const data = await res.json();
      if (data.diagnostics) {
        setDiagnostics(data.diagnostics);
      }
    } catch {
      // silent
    }
  }, [user, setDiagnostics]);

  useEffect(() => {
    if (isAuthenticated && user) {
      loadDiagnostics();
    }
  }, [isAuthenticated, user, loadDiagnostics]);

  // Show splash screen
  if (!appReady) {
    return <LoadingScreen />;
  }

  // Auth screens
  if (!isAuthenticated) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3 }}
        >
          <AuthScreen />
        </motion.div>
      </AnimatePresence>
    );
  }

  // Authenticated app
  const showHeader = currentView !== 'chatbot';
  const showBottomNav = currentView !== 'chatbot';

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/50 to-white">
      {/* Header */}
      {showHeader && <Header />}

      {/* Emergency Banner */}
      <EmergencyBanner />

      {/* Main Content */}
      <main className="max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25 }}
          >
            {currentView === 'dashboard' && <DashboardView />}
            {currentView === 'diagnostic-text' && <DiagnosticTextView />}
            {currentView === 'diagnostic-photo' && <DiagnosticPhotoView />}
            {currentView === 'chatbot' && <ChatbotView />}
            {currentView === 'history' && <HistoryView />}
            {currentView === 'map' && <MapView />}
            {currentView === 'notifications' && <NotificationsView />}
            {currentView === 'settings' && <SettingsView />}
            {currentView === 'profile' && <SettingsView />}
            {currentView === 'emergency' && <MapView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      {showBottomNav && <BottomNav />}
    </div>
  );
}
