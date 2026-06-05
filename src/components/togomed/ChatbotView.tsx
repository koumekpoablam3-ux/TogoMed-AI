'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, HeartPulse, Loader2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { ChatMessage } from '@/types';

export default function ChatbotView() {
  const language = useAppStore((s) => s.language);
  const chatMessages = useAppStore((s) => s.chatMessages);
  const addChatMessage = useAppStore((s) => s.addChatMessage);
  const isChatLoading = useAppStore((s) => s.isChatLoading);
  const setChatLoading = useAppStore((s) => s.setChatLoading);

  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isChatLoading]);

  const handleSend = async () => {
    if (!input.trim() || isChatLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    addChatMessage(userMessage);
    setInput('');
    setChatLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'chat',
          message: userMessage.content,
          language,
        }),
      });

      const data = await res.json();

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response || data.error || 'Désolé, une erreur est survenue.',
        timestamp: Date.now(),
      };

      addChatMessage(assistantMessage);
    } catch {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Désolé, je n\'arrive pas à répondre pour le moment. Veuillez réessayer.',
        timestamp: Date.now(),
      };
      addChatMessage(errorMessage);
    } finally {
      setChatLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const hasMessages = chatMessages.length > 0;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 px-4 py-3 border-b border-sky-100"
      >
        <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
          <HeartPulse className="h-5 w-5 text-sky-700" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-slate-800">{t('chatbot.title')}</h1>
          <p className="text-[11px] text-green-600 font-medium">● En ligne</p>
        </div>
      </motion.div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Welcome message */}
        {!hasMessages && !isChatLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <WelcomeBubble language={language} />
          </motion.div>
        )}

        {/* Chat messages */}
        <AnimatePresence>
          {chatMessages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {msg.role === 'assistant' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center mt-1">
                  <HeartPulse className="h-3.5 w-3.5 text-sky-700" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                  msg.role === 'user'
                    ? 'bg-sky-700 text-white rounded-br-md'
                    : 'bg-sky-50 text-slate-700 rounded-bl-md'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                <p
                  className={`text-[10px] mt-1 ${
                    msg.role === 'user' ? 'text-sky-200' : 'text-slate-400'
                  }`}
                >
                  {new Date(msg.timestamp).toLocaleTimeString(
                    language === 'fr' ? 'fr-FR' : 'en-US',
                    { hour: '2-digit', minute: '2-digit' }
                  )}
                </p>
              </div>

              {msg.role === 'user' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center mt-1">
                  <User className="h-3.5 w-3.5 text-slate-500" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {isChatLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex gap-2"
            >
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center mt-1">
                <HeartPulse className="h-3.5 w-3.5 text-sky-700" />
              </div>
              <div className="bg-sky-50 rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex gap-1.5 items-center">
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                    className="w-2 h-2 bg-sky-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                    className="w-2 h-2 bg-sky-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                    className="w-2 h-2 bg-sky-400 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input bar */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-t border-sky-100 px-4 py-3 bg-white"
      >
        <div className="flex gap-2 items-center">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('chatbot.placeholder')}
            disabled={isChatLoading}
            className="flex-1 h-10 text-sm bg-slate-50 border-sky-200 focus:border-sky-400"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isChatLoading}
            size="icon"
            className="h-10 w-10 rounded-full bg-sky-700 hover:bg-sky-800"
          >
            {isChatLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-center">
          ℹ️ {t('app.disclaimer')}
        </p>
      </motion.div>
    </div>
  );
}

function WelcomeBubble({ language }: { language: string }) {
  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  return (
    <div className="flex gap-2">
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center mt-1">
        <HeartPulse className="h-3.5 w-3.5 text-sky-700" />
      </div>
      <div className="max-w-[80%] bg-sky-50 rounded-2xl rounded-bl-md px-4 py-3">
        <p className="text-sm leading-relaxed text-slate-700">{t('chatbot.welcome')}</p>
      </div>
    </div>
  );
}
