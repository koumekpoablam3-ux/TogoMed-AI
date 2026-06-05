'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Camera,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Calendar,
  Filter,
  ClipboardList,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { Diagnostic } from '@/types';

type FilterType = 'all' | 'text' | 'photo';

function getSeverityColor(gravite: string): string {
  switch (gravite) {
    case 'faible': return 'bg-green-100 text-green-700';
    case 'moderee': return 'bg-yellow-100 text-yellow-700';
    case 'grave': return 'bg-orange-100 text-orange-700';
    case 'critique': return 'bg-red-100 text-red-700';
    default: return 'bg-slate-100 text-slate-600';
  }
}

function getSeverityLabel(gravite: string, language: string): string {
  const t = (key: string) => translations[language as 'fr']?.[key] || translations['fr']?.[key] || key;
  const severityMap: Record<string, string> = {
    faible: t('diagnostic.low'),
    moderee: t('diagnostic.moderate'),
    grave: t('diagnostic.severe'),
    critique: t('diagnostic.critical'),
  };
  return severityMap[gravite] || gravite;
}

export default function HistoryView() {
  const language = useAppStore((s) => s.language);
  const diagnostics = useAppStore((s) => s.diagnostics);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const [filter, setFilter] = useState<FilterType>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredDiagnostics = diagnostics.filter((d) => {
    if (filter === 'all') return true;
    return d.type === filter;
  });

  const filterTabs: { value: FilterType; label: string; icon: typeof FileText }[] = [
    { value: 'all', label: 'Tout', icon: ClipboardList },
    { value: 'text', label: 'Texte', icon: FileText },
    { value: 'photo', label: 'Photo', icon: Camera },
  ];

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-4 p-4 pb-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-xl font-bold text-slate-800">{t('history.title')}</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {diagnostics.length} {t('dashboard.analyses')}
        </p>
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-2"
      >
        {filterTabs.map((tab) => {
          const isActive = filter === tab.value;
          return (
            <Button
              key={tab.value}
              variant={isActive ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(tab.value)}
              className={`text-xs h-8 ${
                isActive
                  ? 'bg-sky-700 hover:bg-sky-800 text-white'
                  : 'border-sky-200 text-slate-600 hover:bg-sky-50'
              }`}
            >
              <tab.icon className="h-3.5 w-3.5 mr-1" />
              {tab.label}
            </Button>
          );
        })}
      </motion.div>

      {/* List */}
      <AnimatePresence mode="popLayout">
        {filteredDiagnostics.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="border-dashed border-sky-200">
              <CardContent className="p-8 flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-sky-50 flex items-center justify-center">
                  <Stethoscope className="h-8 w-8 text-slate-300" />
                </div>
                <p className="text-sm text-slate-400 text-center">{t('history.empty')}</p>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <div className="space-y-2">
            {filteredDiagnostics.map((diag, index) => (
              <DiagnosticCard
                key={diag.id}
                diagnostic={diag}
                language={language}
                expanded={expandedId === diag.id}
                onToggle={() => toggleExpand(diag.id)}
                index={index}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DiagnosticCard({
  diagnostic,
  language,
  expanded,
  onToggle,
  index,
}: {
  diagnostic: Diagnostic;
  language: string;
  expanded: boolean;
  onToggle: () => void;
  index: number;
}) {
  const t = (key: string) => translations[language as 'fr']?.[key] || translations['fr']?.[key] || key;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="border-sky-50 hover:shadow-md transition-shadow overflow-hidden">
        <CardContent className="p-0">
          {/* Main row */}
          <button
            onClick={onToggle}
            className="w-full p-3 flex items-start gap-3 text-left"
          >
            {/* Type icon */}
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                diagnostic.type === 'text' ? 'bg-sky-50' : 'bg-green-50'
              }`}
            >
              {diagnostic.type === 'text' ? (
                <FileText className="h-5 w-5 text-sky-600" />
              ) : (
                <Camera className="h-5 w-5 text-green-600" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <Badge
                  variant="outline"
                  className={`text-[10px] px-1.5 py-0 ${
                    diagnostic.type === 'text'
                      ? 'border-sky-200 text-sky-600'
                      : 'border-green-200 text-green-600'
                  }`}
                >
                  {diagnostic.type === 'text' ? 'Texte' : 'Photo'}
                </Badge>
                <span className="text-[11px] text-slate-400">
                  {new Date(diagnostic.date).toLocaleDateString(
                    language === 'fr' ? 'fr-FR' : 'en-US',
                    { day: 'numeric', month: 'short', year: 'numeric' }
                  )}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-700 truncate">
                {diagnostic.resultat}
              </p>
            </div>

            {/* Right side */}
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <Badge className={`text-[10px] px-1.5 py-0 ${getSeverityColor(diagnostic.gravite)}`}>
                {getSeverityLabel(diagnostic.gravite, language)}
              </Badge>
              <span className="text-[11px] font-semibold text-slate-500">
                {diagnostic.confiance}%
              </span>
              {expanded ? (
                <ChevronUp className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              )}
            </div>
          </button>

          {/* Expanded details */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <Separator className="bg-sky-100" />
                <div className="p-3 space-y-2 bg-sky-50/50">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {t('diagnostic.symptoms')}
                    </span>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {diagnostic.symptomes}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {t('diagnostic.recommendation')}
                    </span>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {diagnostic.recommandation}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}
