'use client';

import { motion } from 'framer-motion';
import {
  Globe,
  Bell,
  BellOff,
  Wifi,
  WifiOff,
  Sun,
  Moon,
  Info,
  LogOut,
  ChevronRight,
  HeartPulse,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { Language } from '@/types';
import { useTheme } from 'next-themes';

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ee', label: 'Ewé', flag: '🇹🇬' },
  { code: 'kab', label: 'Kabyè', flag: '🇹🇬' },
];

export default function SettingsView() {
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const logout = useAppStore((s) => s.logout);
  const user = useAppStore((s) => s.user);
  const { theme, setTheme } = useTheme();

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const isDark = theme === 'dark';

  return (
    <div className="space-y-4 p-4 pb-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-xl font-bold text-slate-800">{t('settings.title')}</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {user ? `${user.prenom} ${user.nom}` : ''}
        </p>
      </motion.div>

      {/* Language */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-sky-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Globe className="h-4 w-4 text-sky-700" />
              {t('settings.language')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                  language === lang.code
                    ? 'bg-sky-50 border border-sky-200'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{lang.flag}</span>
                  <span
                    className={`text-sm ${
                      language === lang.code ? 'font-semibold text-sky-700' : 'text-slate-600'
                    }`}
                  >
                    {lang.label}
                  </span>
                </div>
                {language === lang.code && (
                  <Badge className="bg-sky-700 text-white text-[10px] px-2 py-0.5">
                    ✓
                  </Badge>
                )}
              </button>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Notifications & Theme */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Card className="border-sky-50">
          <CardContent className="p-4 space-y-4">
            {/* Notifications toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-sky-50 flex items-center justify-center">
                  <Bell className="h-4.5 w-4.5 text-sky-700" />
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-700">
                    {t('settings.notifications')}
                  </Label>
                  <p className="text-[11px] text-slate-400">Activer les alertes</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <Separator className="bg-sky-100" />

            {/* Theme toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center">
                  {isDark ? (
                    <Moon className="h-4.5 w-4.5 text-amber-600" />
                  ) : (
                    <Sun className="h-4.5 w-4.5 text-amber-500" />
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-700">
                    {t('settings.theme')}
                  </Label>
                  <p className="text-[11px] text-slate-400">
                    {isDark ? 'Mode sombre' : 'Mode clair'}
                  </p>
                </div>
              </div>
              <Switch
                checked={isDark}
                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              />
            </div>

            <Separator className="bg-sky-100" />

            {/* Offline mode status */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
                  <Wifi className="h-4.5 w-4.5 text-green-600" />
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-700">
                    {t('settings.offline')}
                  </Label>
                  <p className="text-[11px] text-slate-400">Statut de connexion</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-700 text-[10px]">
                <Wifi className="h-3 w-3 mr-1" />
                En ligne
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-sky-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Info className="h-4 w-4 text-sky-700" />
              {t('settings.about')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
                <HeartPulse className="h-6 w-6 text-sky-700" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{t('app.name')}</p>
                <p className="text-xs text-slate-500">Version 1.0.0</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t('app.tagline')} — Conçu pour améliorer l&apos;accès aux soins au Togo grâce à l&apos;intelligence artificielle.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Logout */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <Button
          onClick={logout}
          variant="outline"
          className="w-full h-11 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-semibold"
        >
          <LogOut className="h-4 w-4 mr-2" />
          {t('auth.logout')}
        </Button>
      </motion.div>
    </div>
  );
}
