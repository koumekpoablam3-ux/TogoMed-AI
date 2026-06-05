'use client';

import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Stethoscope,
  MapPin,
  MessageCircle,
  Settings,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { Language, ViewType } from '@/types';

const tabs: { view: ViewType; icon: typeof LayoutDashboard; labelKey: string }[] = [
  { view: 'dashboard', icon: LayoutDashboard, labelKey: 'nav.dashboard' },
  { view: 'diagnostic-text', icon: Stethoscope, labelKey: 'nav.diagnostic' },
  { view: 'map', icon: MapPin, labelKey: 'nav.map' },
  { view: 'chatbot', icon: MessageCircle, labelKey: 'nav.chatbot' },
  { view: 'settings', icon: Settings, labelKey: 'nav.settings' },
];

export default function BottomNav() {
  const currentView = useAppStore((s) => s.currentView);
  const setCurrentView = useAppStore((s) => s.setCurrentView);
  const language = useAppStore((s) => s.language);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-lg border-t border-sky-100">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {tabs.map((tab) => {
          const isActive =
            currentView === tab.view ||
            (tab.view === 'diagnostic-text' && currentView === 'diagnostic-photo');
          const Icon = tab.icon;

          return (
            <motion.button
              key={tab.view}
              onClick={() => setCurrentView(tab.view)}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 py-1 relative"
              whileTap={{ scale: 0.92 }}
            >
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute -top-0 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-sky-700 rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <motion.div
                animate={{
                  color: isActive ? '#0369A1' : '#94a3b8',
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              </motion.div>
              <motion.span
                animate={{
                  color: isActive ? '#0369A1' : '#94a3b8',
                  fontWeight: isActive ? 600 : 400,
                }}
                transition={{ duration: 0.2 }}
                className="text-[10px] leading-tight"
              >
                {t(tab.labelKey)}
              </motion.span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
