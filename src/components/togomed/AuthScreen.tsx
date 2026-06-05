'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartPulse, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { User } from '@/types';

export default function AuthScreen() {
  const currentView = useAppStore((s) => s.currentView);
  const language = useAppStore((s) => s.language);
  const setUser = useAppStore((s) => s.setUser);
  const setCurrentView = useAppStore((s) => s.setCurrentView);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const isLogin = currentView === 'login';

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register fields
  const [regPrenom, setRegPrenom] = useState('');
  const [regNom, setRegNom] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
        setLoading(false);
        return;
      }

      const user: User = data.user;
      setUser(user);
      setCurrentView('dashboard');
    } catch {
      setError(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth?action=register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prenom: regPrenom,
          nom: regNom,
          email: regEmail,
          telephone: regPhone,
          password: regPassword,
        }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
        setLoading(false);
        return;
      }

      const user: User = data.user;
      setUser(user);
      setCurrentView('dashboard');
    } catch {
      setError(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-green-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="flex flex-col items-center gap-2 mb-6"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-sky-700 rounded-2xl opacity-20 blur-xl" />
            <div className="relative bg-white rounded-2xl p-4 shadow-lg">
              <HeartPulse className="h-12 w-12 text-sky-700" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-sky-700">{t('app.name')}</h1>
          <p className="text-sm text-slate-500">{t('app.tagline')}</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLogin ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="shadow-xl border-sky-100">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl text-center text-sky-700">
                    {t('auth.login')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-600"
                      >
                        {error}
                      </motion.div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="login-email" className="text-sm font-medium">
                        {t('auth.email')}
                      </Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="email@exemple.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password" className="text-sm font-medium">
                        {t('auth.password')}
                      </Label>
                      <div className="relative">
                        <Input
                          id="login-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          required
                          className="h-11 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <button
                        type="button"
                        className="text-xs text-sky-600 hover:text-sky-700 underline"
                      >
                        {t('auth.forgotPassword')}
                      </button>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-11 bg-sky-700 hover:bg-sky-800 text-white font-semibold"
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : null}
                      {t('auth.loginBtn')}
                    </Button>
                  </form>

                  <div className="mt-6 text-center">
                    <p className="text-sm text-slate-500">
                      {t('auth.noAccount')}{' '}
                      <button
                        onClick={() => {
                          setError('');
                          setCurrentView('register');
                        }}
                        className="text-sky-600 hover:text-sky-700 font-semibold underline"
                      >
                        {t('auth.registerBtn')}
                      </button>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="register"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="shadow-xl border-sky-100">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl text-center text-sky-700">
                    {t('auth.register')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleRegister} className="space-y-4">
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-600"
                      >
                        {error}
                      </motion.div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="reg-prenom" className="text-sm font-medium">
                          {t('auth.firstname')}
                        </Label>
                        <Input
                          id="reg-prenom"
                          placeholder="Kofi"
                          value={regPrenom}
                          onChange={(e) => setRegPrenom(e.target.value)}
                          required
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-nom" className="text-sm font-medium">
                          {t('auth.name')}
                        </Label>
                        <Input
                          id="reg-nom"
                          placeholder="Amegah"
                          value={regNom}
                          onChange={(e) => setRegNom(e.target.value)}
                          required
                          className="h-11"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-email" className="text-sm font-medium">
                        {t('auth.email')}
                      </Label>
                      <Input
                        id="reg-email"
                        type="email"
                        placeholder="email@exemple.com"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-phone" className="text-sm font-medium">
                        {t('auth.phone')}
                      </Label>
                      <Input
                        id="reg-phone"
                        type="tel"
                        placeholder="+228 90 11 22 33"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-password" className="text-sm font-medium">
                        {t('auth.password')}
                      </Label>
                      <div className="relative">
                        <Input
                          id="reg-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          required
                          minLength={6}
                          className="h-11 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-semibold"
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : null}
                      {t('auth.registerBtn')}
                    </Button>
                  </form>

                  <div className="mt-6 text-center">
                    <p className="text-sm text-slate-500">
                      {t('auth.hasAccount')}{' '}
                      <button
                        onClick={() => {
                          setError('');
                          setCurrentView('login');
                        }}
                        className="text-sky-600 hover:text-sky-700 font-semibold underline"
                      >
                        {t('auth.loginBtn')}
                      </button>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
