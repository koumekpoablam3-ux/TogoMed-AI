'use client';

import { motion } from 'framer-motion';
import {
  Activity,
  Camera,
  FileText,
  MapPin,
  MessageCircle,
  Clock,
  TrendingUp,
  Heart,
  Stethoscope,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { Diagnostic, ViewType } from '@/types';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const healthTips = [
  {
    fr: 'Buvez au moins 2 litres d\'eau par jour pour maintenir une bonne hydratation, surtout par temps chaud.',
    en: 'Drink at least 2 liters of water daily to stay well hydrated, especially in hot weather.',
    ee: 'Nom ɖo ameɖe 2 litrɖo dzi ɖe ɖagbe me, kpakple eƒe ƒuƒo ƒe ƒu na ŋu.',
    kab: 'Nom ɖo ameɖe 2 litrɖo dzi ɖe ɖagbe me, kpakple eƒe ƒuƒo ƒe ƒu na ŋu.',
  },
  {
    fr: 'Lavez-vous les mains régulièrement avec du savon pour prévenir les maladies infectieuses.',
    en: 'Wash your hands regularly with soap to prevent infectious diseases.',
    ee: 'Fɔ ƒe se ɖo ɖo se ɖe sabɔ na ŋu, kpakple eƒe ɖoɖo xexeame la ɖo alɔ.',
    kab: 'Fɔ ƒe se ɖo ɖo se ɖe sabɔ na ŋu, kpakple eƒe ɖoɖo xexeame la ɖo alɔ.',
  },
  {
    fr: 'Dormez 7 à 8 heures par nuit pour renforcer votre système immunitaire.',
    en: 'Sleep 7 to 8 hours per night to strengthen your immune system.',
    ee: 'Gbɔ 7 kple 8 ɣeto ɖe ɖagbe me, na eƒe agbenɔ̃ la ɖo alɔ.',
    kab: 'Gbɔ 7 kple 8 ɣeto ɖe ɖagbe me, na eƒe agbenɔ̃ la ɖo alɔ.',
  },
];

function getSeverityColor(gravite: string): string {
  switch (gravite) {
    case 'faible': return 'bg-green-100 text-green-700';
    case 'moderee': return 'bg-yellow-100 text-yellow-700';
    case 'grave': return 'bg-orange-100 text-orange-700';
    case 'critique': return 'bg-red-100 text-red-700';
    default: return 'bg-slate-100 text-slate-600';
  }
}

export default function DashboardView() {
  const user = useAppStore((s) => s.user);
  const language = useAppStore((s) => s.language);
  const diagnostics = useAppStore((s) => s.diagnostics);
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const recentDiagnostics = diagnostics.slice(0, 3);
  const lastDiagnostic = diagnostics.length > 0 ? diagnostics[0] : null;

  const tipIndex = Math.floor(Date.now() / 86400000) % healthTips.length;
  const healthTip = healthTips[tipIndex];

  const quickActions: { view: ViewType; icon: typeof Stethoscope; labelKey: string; color: string; bg: string }[] = [
    { view: 'diagnostic-text', icon: FileText, labelKey: 'diagnostic.textTitle', color: 'text-sky-700', bg: 'bg-sky-50 hover:bg-sky-100' },
    { view: 'diagnostic-photo', icon: Camera, labelKey: 'diagnostic.photoTitle', color: 'text-green-600', bg: 'bg-green-50 hover:bg-green-100' },
    { view: 'map', icon: MapPin, labelKey: 'nav.map', color: 'text-orange-600', bg: 'bg-orange-50 hover:bg-orange-100' },
    { view: 'chatbot', icon: MessageCircle, labelKey: 'nav.chatbot', color: 'text-purple-600', bg: 'bg-purple-50 hover:bg-purple-100' },
  ];

  const statsCards = [
    {
      label: t('dashboard.totalAnalyses'),
      value: diagnostics.length,
      icon: Activity,
      color: 'text-sky-700',
      bg: 'bg-sky-50',
    },
    {
      label: t('dashboard.lastAnalysis'),
      value: lastDiagnostic
        ? new Date(lastDiagnostic.date).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'short' })
        : '—',
      icon: Clock,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      label: t('diagnostic.severity'),
      value: lastDiagnostic
        ? lastDiagnostic.gravite.charAt(0).toUpperCase() + lastDiagnostic.gravite.slice(1)
        : '—',
      icon: TrendingUp,
      color: lastDiagnostic?.gravite === 'critique' || lastDiagnostic?.gravite === 'grave'
        ? 'text-red-600'
        : 'text-green-600',
      bg: lastDiagnostic?.gravite === 'critique' || lastDiagnostic?.gravite === 'grave'
        ? 'bg-red-50'
        : 'bg-green-50',
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-4 p-4 pb-20"
    >
      {/* Welcome */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold text-slate-800">
          {t('dashboard.welcome')}, {user?.prenom || '...'} 👋
        </h1>
        <p className="text-sm text-slate-500 mt-1">{t('app.tagline')}</p>
      </motion.div>

      {/* Stats cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
        {statsCards.map((stat) => (
          <Card key={stat.label} className="border-sky-50 shadow-sm">
            <CardContent className="p-3 text-center">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${stat.bg} mb-2`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <p className="text-lg font-bold text-slate-800">
                {typeof stat.value === 'number' ? stat.value : stat.value}
              </p>
              <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-sm font-semibold text-slate-600 mb-2">{t('dashboard.quickActions')}</h2>
        <div className="grid grid-cols-4 gap-2">
          {quickActions.map((action) => (
            <motion.button
              key={action.view}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentView(action.view)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl ${action.bg} transition-colors`}
            >
              <action.icon className={`h-6 w-6 ${action.color}`} />
              <span className="text-[11px] font-medium text-slate-700 text-center leading-tight">
                {t(action.labelKey)}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Recent Diagnostics */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-slate-600">{t('dashboard.recentHistory')}</h2>
          {diagnostics.length > 0 && (
            <button
              onClick={() => setCurrentView('history')}
              className="text-xs text-sky-600 hover:text-sky-700 font-medium flex items-center gap-0.5"
            >
              Tout voir <ChevronRight className="h-3 w-3" />
            </button>
          )}
        </div>

        {recentDiagnostics.length === 0 ? (
          <Card className="border-dashed border-sky-200">
            <CardContent className="p-4 text-center">
              <Stethoscope className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-400">{t('history.empty')}</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {recentDiagnostics.map((diag, index) => (
              <DiagnosticCard key={diag.id} diagnostic={diag} index={index} language={language} />
            ))}
          </div>
        )}
      </motion.div>

      {/* Health Tip */}
      <motion.div variants={itemVariants}>
        <Card className="border-green-100 bg-gradient-to-r from-green-50 to-emerald-50">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Heart className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <Sparkles className="h-3.5 w-3.5 text-green-600" />
                  <h3 className="text-sm font-semibold text-green-700">{t('dashboard.healthTips')}</h3>
                </div>
                <p className="text-xs text-green-600 leading-relaxed">
                  {healthTip[language] || healthTip.fr}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

function DiagnosticCard({
  diagnostic,
  index,
  language,
}: {
  diagnostic: Diagnostic;
  index: number;
  language: string;
}) {
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card
        className="cursor-pointer hover:shadow-md transition-shadow border-sky-50"
        onClick={() => setCurrentView('history')}
      >
        <CardContent className="p-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-sky-200 text-sky-600">
                  {diagnostic.type === 'text' ? '📝 Texte' : '📷 Photo'}
                </Badge>
                <span className="text-[11px] text-slate-400">
                  {new Date(diagnostic.date).toLocaleDateString(
                    language === 'fr' ? 'fr-FR' : 'en-US',
                    { day: 'numeric', month: 'short', year: 'numeric' }
                  )}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-700 truncate">{diagnostic.resultat}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge className={`text-[10px] px-1.5 py-0 ${getSeverityColor(diagnostic.gravite)}`}>
                {diagnostic.gravite.charAt(0).toUpperCase() + diagnostic.gravite.slice(1)}
              </Badge>
              <span className="text-[11px] text-slate-400">{diagnostic.confiance}%</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
