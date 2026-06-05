'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';

export default function EmergencyBanner() {
  const isEmergency = useAppStore((s) => s.isEmergency);
  const language = useAppStore((s) => s.language);
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  return (
    <AnimatePresence>
      {isEmergency && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="w-full"
        >
          <div className="relative bg-gradient-to-r from-red-600 via-red-500 to-orange-500 overflow-hidden">
            {/* Animated pulse overlay */}
            <motion.div
              animate={{
                opacity: [0.1, 0.3, 0.1],
                scale: [1, 1.02, 1],
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-white"
            />

            <div className="relative px-4 py-3">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, repeatDelay: 1 }}
                  className="flex-shrink-0"
                >
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <AlertTriangle className="h-6 w-6 text-white" />
                  </div>
                </motion.div>

                <div className="flex-1 min-w-0">
                  <h2 className="text-sm font-bold text-white">{t('emergency.title')}</h2>
                  <p className="text-[11px] text-white/80 mt-0.5 leading-relaxed line-clamp-2">
                    {t('emergency.message')}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 mt-3">
                <Button
                  size="sm"
                  onClick={() => setCurrentView('map')}
                  className="flex-1 h-8 bg-white text-red-600 hover:bg-red-50 font-semibold text-xs"
                >
                  <MapPin className="h-3.5 w-3.5 mr-1" />
                  {t('emergency.findNearby')}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 h-8 bg-white/10 border-white/30 text-white hover:bg-white/20 font-semibold text-xs"
                >
                  <Phone className="h-3.5 w-3.5 mr-1" />
                  Appeler 117
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
