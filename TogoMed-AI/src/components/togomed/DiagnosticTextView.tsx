'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Thermometer,
  Wind,
  Headphones,
  BatteryLow,
  Brain,
  Bone,
  Loader2,
  MapPin,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { analyzeSymptoms } from '@/lib/diagnostic-engine';
import type { AIDiagnosticResult, SymptomEntry } from '@/types';

const symptomIcons: Record<string, typeof Thermometer> = {
  fever: Thermometer,
  cough: Wind,
  headache: Headphones,
  fatigue: BatteryLow,
  nausea: Brain,
  jointPain: Bone,
};

function getSeverityColor(gravite: string): string {
  switch (gravite) {
    case 'faible': return 'bg-green-100 text-green-700 border-green-200';
    case 'moderee': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    case 'grave': return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'critique': return 'bg-red-100 text-red-700 border-red-200';
    default: return 'bg-slate-100 text-slate-600 border-slate-200';
  }
}

function getProgressColor(confiance: number): string {
  if (confiance >= 80) return '[&>div]:bg-green-500';
  if (confiance >= 50) return '[&>div]:bg-yellow-500';
  return '[&>div]:bg-sky-500';
}

export default function DiagnosticTextView() {
  const symptoms = useAppStore((s) => s.symptoms);
  const toggleSymptom = useAppStore((s) => s.toggleSymptom);
  const freeSymptoms = useAppStore((s) => s.freeSymptoms);
  const setFreeSymptoms = useAppStore((s) => s.setFreeSymptoms);
  const setIsEmergency = useAppStore((s) => s.setIsEmergency);
  const language = useAppStore((s) => s.language);
  const user = useAppStore((s) => s.user);
  const addDiagnostic = useAppStore((s) => s.addDiagnostic);
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const [result, setResult] = useState<AIDiagnosticResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Derive emergency state from symptoms
  const showEmergency = useMemo(() => {
    const emergencyLabels = [
      'difficulté respiratoire',
      'convulsions',
      'fièvre très élevée',
      'saignement',
      'douleur thoracique',
      'perte de conscience',
    ];
    const selectedLabels = symptoms
      .filter((s) => s.value)
      .map((s) => s.label.toLowerCase());
    const hasEmergencySymptom = emergencyLabels.some((e) =>
      selectedLabels.includes(e)
    );
    const hasEmergencyKeyword = emergencyLabels.some((e) =>
      freeSymptoms.toLowerCase().includes(e)
    );
    const isEmerg = hasEmergencySymptom || hasEmergencyKeyword;
    setIsEmergency(isEmerg);
    return isEmerg;
  }, [symptoms, freeSymptoms, setIsEmergency]);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setResult(null);

    // Simulate small delay for UX
    await new Promise((resolve) => setTimeout(resolve, 800));

    const analysisResult = analyzeSymptoms(symptoms, freeSymptoms);
    setResult(analysisResult);
    setAnalyzing(false);

    // Save diagnostic to database
    if (user && analysisResult.confiance > 0) {
      try {
        const symptomsSummary = symptoms
          .filter((s) => s.value)
          .map((s) => s.label)
          .join(', ');
        const fullSymptoms = freeSymptoms.trim()
          ? `${symptomsSummary}. ${freeSymptoms}`
          : symptomsSummary;

        const res = await fetch('/api/diagnostics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id,
            symptomes: fullSymptoms,
            type: 'text',
            resultat: analysisResult.maladie,
            confiance: analysisResult.confiance,
            gravite: analysisResult.gravite,
            recommandation: analysisResult.recommandation,
          }),
        });

        const data = await res.json();
        if (data.diagnostic) {
          addDiagnostic(data.diagnostic);
        }
      } catch {
        // Silent fail - result is still shown
      }
    }
  };

  const activeCount = symptoms.filter((s) => s.value).length;

  return (
    <div className="space-y-4 p-4 pb-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-xl font-bold text-slate-800">{t('diagnostic.textTitle')}</h1>
        <p className="text-sm text-slate-500 mt-0.5">{t('diagnostic.symptoms')}</p>
      </motion.div>

      {/* Emergency Banner */}
      <AnimatePresence>
        {showEmergency && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-4 text-white">
              <div className="flex items-start gap-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <AlertTriangle className="h-6 w-6 flex-shrink-0" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm">{t('emergency.title')}</h3>
                  <p className="text-xs mt-1 opacity-90 leading-relaxed">{t('emergency.message')}</p>
                  <Button
                    size="sm"
                    onClick={() => setCurrentView('map')}
                    className="mt-3 bg-white text-red-600 hover:bg-red-50 font-semibold text-xs h-8"
                  >
                    <MapPin className="h-3.5 w-3.5 mr-1" />
                    {t('emergency.findNearby')}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Symptom Toggles */}
      <Card className="border-sky-50">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-slate-700">
            {t('diagnostic.symptoms')}{' '}
            {activeCount > 0 && (
              <Badge variant="secondary" className="ml-1 text-[10px] bg-sky-100 text-sky-700">
                {activeCount}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {symptoms.map((symptom, index) => {
            const Icon = symptomIcons[symptom.id] || Thermometer;
            return (
              <motion.div
                key={symptom.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between py-1"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                      symptom.value ? 'bg-sky-100' : 'bg-slate-50'
                    }`}
                  >
                    <Icon
                      className={`h-4.5 w-4.5 transition-colors ${
                        symptom.value ? 'text-sky-700' : 'text-slate-400'
                      }`}
                    />
                  </div>
                  <Label className="text-sm font-medium text-slate-700 cursor-pointer">
                    {symptom.label}
                  </Label>
                </div>
                <Switch
                  checked={symptom.value}
                  onCheckedChange={() => toggleSymptom(symptom.id)}
                />
              </motion.div>
            );
          })}
        </CardContent>
      </Card>

      {/* Free text */}
      <Card className="border-sky-50">
        <CardContent className="p-4">
          <Label className="text-sm font-medium text-slate-700 mb-2 block">
            {t('diagnostic.freeSymptoms')}
          </Label>
          <Textarea
            value={freeSymptoms}
            onChange={(e) => setFreeSymptoms(e.target.value)}
            placeholder={t('diagnostic.freeSymptoms')}
            className="min-h-[80px] resize-none text-sm"
          />
        </CardContent>
      </Card>

      {/* Analyze Button */}
      <Button
        onClick={handleAnalyze}
        disabled={analyzing || (activeCount === 0 && !freeSymptoms.trim())}
        className="w-full h-12 bg-sky-700 hover:bg-sky-800 text-white font-semibold text-sm"
      >
        {analyzing ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            {t('photo.analyzing')}
          </>
        ) : (
          <>
            {t('diagnostic.analyze')}
            <ArrowRight className="h-4 w-4 ml-2" />
          </>
        )}
      </Button>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="border-sky-100 shadow-md overflow-hidden">
              <div className={`h-1 ${
                result.gravite === 'critique' || result.gravite === 'grave'
                  ? 'bg-gradient-to-r from-red-400 to-red-500'
                  : result.gravite === 'moderee'
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-400'
                  : 'bg-gradient-to-r from-green-400 to-emerald-400'
              }`} />
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-slate-800">{t('diagnostic.result')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Disease name */}
                <div>
                  <p className="text-sm text-slate-500 mb-1">{t('diagnostic.result')}</p>
                  <p className="text-lg font-bold text-slate-800">{result.maladie}</p>
                </div>

                {/* Confidence bar */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-500">{t('diagnostic.confidence')}</span>
                    <span className="text-sm font-bold text-slate-700">{result.confiance}%</span>
                  </div>
                  <Progress value={result.confiance} className={`h-2.5 ${getProgressColor(result.confiance)}`} />
                </div>

                {/* Severity badge */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-500">{t('diagnostic.severity')}:</span>
                  <Badge className={`text-xs ${getSeverityColor(result.gravite)}`}>
                    {result.gravite.charAt(0).toUpperCase() + result.gravite.slice(1)}
                  </Badge>
                </div>

                {/* Recommendation */}
                <div>
                  <p className="text-sm text-slate-500 mb-1">{t('diagnostic.recommendation')}</p>
                  <p className="text-sm text-slate-700 leading-relaxed bg-sky-50 rounded-lg p-3">
                    {result.recommandation}
                  </p>
                </div>

                {/* Details */}
                {result.details && (
                  <p className="text-xs text-slate-500 italic">{result.details}</p>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentView('map')}
                    className="flex-1 border-sky-200 text-sky-700 hover:bg-sky-50"
                  >
                    <MapPin className="h-4 w-4 mr-1.5" />
                    {t('emergency.findNearby')}
                  </Button>
                </div>

                {/* Disclaimer */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <p className="text-[11px] text-amber-700 leading-relaxed">
                    ℹ️ {t('app.disclaimer')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


