'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  BellOff,
  RefreshCw,
  Check,
  CheckCheck,
  Info,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { AppNotification } from '@/types';

export default function NotificationsView() {
  const language = useAppStore((s) => s.language);
  const user = useAppStore((s) => s.user);
  const notifications = useAppStore((s) => s.notifications);
  const setNotifications = useAppStore((s) => s.setNotifications);
  const markAsRead = useAppStore((s) => s.markAsRead);
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch notifications
  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  const fetchNotifications = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/notifications?userId=${user.id}`);
      const data = await res.json();
      setNotifications(data.notifications || []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notification: AppNotification) => {
    if (notification.lu) return;
    markAsRead(notification.id);

    try {
      await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: notification.id }),
      });
    } catch {
      // silent
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchNotifications();
    setRefreshing(false);
  };

  const handleMarkAllRead = async () => {
    const unread = notifications.filter((n) => !n.lu);
    for (const n of unread) {
      markAsRead(n.id);
      try {
        await fetch('/api/notifications', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: n.id }),
        });
      } catch {
        // silent
      }
    }
  };

  const unreadCount = notifications.filter((n) => !n.lu).length;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffHours < 1) return t('notification.title');
    if (diffHours < 24) return `Il y a ${Math.floor(diffHours)}h`;
    if (diffDays < 7) return `Il y a ${Math.floor(diffDays)}j`;
    return date.toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <div className="space-y-4 p-4 pb-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-xl font-bold text-slate-800">{t('notification.title')}</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {unreadCount > 0 ? `${unreadCount} non lue${unreadCount > 1 ? 's' : ''}` : 'Tout est lu'}
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMarkAllRead}
              className="text-xs text-sky-600 hover:text-sky-700 h-8"
            >
              <CheckCheck className="h-3.5 w-3.5 mr-1" />
              Tout lire
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
            className="text-xs text-slate-500 h-8"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </motion.div>

      {/* List */}
      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-sky-50">
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 bg-slate-100 rounded" />
                    <div className="h-3 w-1/2 bg-slate-100 rounded" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="border-dashed border-sky-200">
            <CardContent className="p-8 flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-sky-50 flex items-center justify-center">
                <BellOff className="h-8 w-8 text-slate-300" />
              </div>
              <p className="text-sm text-slate-400 text-center">{t('notification.empty')}</p>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  className={`cursor-pointer transition-colors ${
                    notification.lu
                      ? 'border-sky-50 bg-white'
                      : 'border-sky-200 bg-sky-50/50 hover:bg-sky-50'
                  }`}
                  onClick={() => handleMarkAsRead(notification)}
                >
                  <CardContent className="p-3">
                    <div className="flex gap-3">
                      {/* Icon */}
                      <div
                        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                          notification.lu ? 'bg-slate-100' : 'bg-sky-100'
                        }`}
                      >
                        {notification.lu ? (
                          <Check className="h-4 w-4 text-slate-400" />
                        ) : (
                          <Bell className="h-4 w-4 text-sky-600" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3
                            className={`text-sm truncate ${
                              notification.lu ? 'text-slate-600 font-medium' : 'text-slate-800 font-semibold'
                            }`}
                          >
                            {notification.titre}
                          </h3>
                          {!notification.lu && (
                            <div className="flex-shrink-0 w-2 h-2 rounded-full bg-sky-600 mt-1.5" />
                          )}
                        </div>
                        <p className={`text-xs mt-0.5 leading-relaxed ${
                          notification.lu ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          {notification.contenu}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1.5">
                          {formatDate(notification.date)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
