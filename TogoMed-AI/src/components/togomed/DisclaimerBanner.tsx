'use client';

import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';

export default function DisclaimerBanner() {
  const language = useAppStore((s) => s.language);
  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-amber-50 border border-amber-200 rounded-lg p-3"
    >
      <div className="flex gap-2.5">
        <div className="flex-shrink-0 mt-0.5">
          <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center">
            <Info className="h-3 w-3 text-amber-600" />
          </div>
        </div>
        <p className="text-[11px] text-amber-700 leading-relaxed">
          {t('app.disclaimer')}
        </p>
      </div>
    </motion.div>
  );
}
