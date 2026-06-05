'use client';

import { Bell, Globe, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { HeartPulse } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { Language } from '@/types';

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ee', label: 'Ewé', flag: '🇹🇬' },
  { code: 'kab', label: 'Kabyè', flag: '🇹🇬' },
];

export default function Header() {
  const user = useAppStore((s) => s.user);
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const unreadCount = useAppStore((s) => s.notifications.filter((n) => !n.lu).length);
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const currentLang = languages.find((l) => l.code === language) || languages[0];

  const userInitials = user
    ? `${user.prenom.charAt(0)}${user.nom.charAt(0)}`.toUpperCase()
    : 'U';

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 bg-white border-b border-sky-100 shadow-sm"
    >
      <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <HeartPulse className="h-7 w-7 text-sky-700" />
          </div>
          <span className="font-bold text-lg text-sky-700 tracking-tight">
            {t('app.name')}
          </span>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Language selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 gap-1 text-xs font-medium text-slate-600 hover:text-sky-700"
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline">{currentLang.flag} {currentLang.code.toUpperCase()}</span>
                <span className="sm:hidden">{currentLang.flag}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`cursor-pointer ${
                    language === lang.code
                      ? 'bg-sky-50 text-sky-700 font-semibold'
                      : ''
                  }`}
                >
                  <span className="mr-2">{lang.flag}</span>
                  {lang.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            className="relative h-8 w-8 p-0 hover:text-sky-700"
            onClick={() => setCurrentView('notifications')}
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 flex items-center justify-center"
              >
                <Badge className="h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-red-500 text-white rounded-full border-0">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </Badge>
              </motion.span>
            )}
          </Button>

          {/* User Avatar */}
          <Avatar className="h-8 w-8 cursor-pointer border-2 border-sky-100" onClick={() => setCurrentView('profile')}>
            <AvatarFallback className="bg-sky-100 text-sky-700 text-xs font-bold">
              {user ? userInitials : <User className="h-4 w-4" />}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </motion.header>
  );
}
