'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Upload,
  Loader2,
  MapPin,
  ArrowRight,
  X,
  ImageIcon,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { analyzePhoto } from '@/lib/diagnostic-engine';
import type { AIDiagnosticResult } from '@/types';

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

export default function DiagnosticPhotoView() {
  const language = useAppStore((s) => s.language);
  const user = useAppStore((s) => s.user);
  const addDiagnostic = useAppStore((s) => s.addDiagnostic);
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string>('');
  const [result, setResult] = useState<AIDiagnosticResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImageBase64(base64);
      setImagePreview(URL.createObjectURL(file));
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!imageBase64) return;
    setAnalyzing(true);
    setResult(null);

    try {
      const analysisResult = await analyzePhoto(imageBase64);
      setResult(analysisResult);

      // Save diagnostic to database
      if (user && analysisResult.confiance > 0) {
        const res = await fetch('/api/diagnostics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id,
            symptomes: 'Analyse par photo',
            type: 'photo',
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
      }
    } catch {
      // Silent fail
    } finally {
      setAnalyzing(false);
    }
  };

  const clearImage = () => {
    setImagePreview(null);
    setImageBase64('');
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4 p-4 pb-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-xl font-bold text-slate-800">{t('diagnostic.photoTitle')}</h1>
        <p className="text-sm text-slate-500 mt-0.5">{t('photo.instructions')}</p>
      </motion.div>

      {/* Upload area */}
      <AnimatePresence mode="wait">
        {!imagePreview ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card
              className="border-2 border-dashed border-sky-200 bg-sky-50/50 cursor-pointer hover:border-sky-300 hover:bg-sky-50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <CardContent className="p-8 flex flex-col items-center gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-16 h-16 rounded-2xl bg-sky-100 flex items-center justify-center"
                >
                  <Camera className="h-8 w-8 text-sky-600" />
                </motion.div>
                <div className="text-center space-y-2">
                  <p className="text-sm font-semibold text-slate-700">{t('photo.takePhoto')}</p>
                  <p className="text-xs text-slate-500">{t('photo.importPhoto')}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs border-sky-200 text-sky-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                  >
                    <Camera className="h-3.5 w-3.5 mr-1" />
                    {t('photo.takePhoto')}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs border-green-200 text-green-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Use a file input without capture for gallery
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = 'image/*';
                      input.onchange = (ev) => handleFileChange(ev as React.ChangeEvent<HTMLInputElement>);
                      input.click();
                    }}
                  >
                    <Upload className="h-3.5 w-3.5 mr-1" />
                    {t('photo.importPhoto')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="overflow-hidden border-sky-100">
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Aperçu"
                  className="w-full h-48 object-cover"
                />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute top-2 right-2 h-7 w-7 p-0 rounded-full"
                  onClick={clearImage}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
              <CardContent className="p-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Image sélectionnée</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Analyze button */}
      <Button
        onClick={handleAnalyze}
        disabled={!imagePreview || analyzing}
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

      {/* Loading indicator */}
      <AnimatePresence>
        {analyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3 py-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
            >
              <Loader2 className="h-8 w-8 text-sky-600" />
            </motion.div>
            <p className="text-sm text-slate-500">{t('photo.analyzing')}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {result && !analyzing && (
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
