'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';

export interface AIContextState {
  page?: string;
  lessonId?: string;
  topic?: string;
  extraContext?: string;
}

interface AITutorContextType {
  isOpen: boolean;
  openTutor: (context?: AIContextState) => void;
  closeTutor: () => void;
  currentContext: AIContextState;
  updateContext: (context: Partial<AIContextState>) => void;
}

const AITutorContext = createContext<AITutorContextType | undefined>(undefined);

// Map pathnames to human-readable page labels
function getPageLabel(pathname: string): string {
  if (pathname === '/dashboard') return 'Dashboard';
  if (pathname === '/learn') return 'Learning Path';
  if (pathname.startsWith('/learn/')) return `Lesson: ${pathname.split('/').pop()}`;
  if (pathname === '/practice') return 'Investment Simulator';
  if (pathname === '/calculators') return 'Financial Calculators';
  if (pathname.startsWith('/calculators')) return 'Financial Calculators';
  if (pathname === '/glossary') return 'Money Glossary';
  if (pathname.startsWith('/glossary')) return 'Money Glossary';
  if (pathname === '/health') return 'Money Health Check';
  if (pathname === '/achievements') return 'Achievements';
  if (pathname === '/profile') return 'Profile & Settings';
  if (pathname === '/' || pathname === '') return 'FinVera Home';
  return 'FinVera';
}

export function AITutorProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [overrideContext, setOverrideContext] = useState<AIContextState>({});
  const pathname = usePathname();

  const pageLabel = getPageLabel(pathname || '');

  // Merged context: page is always auto-detected; other fields can be overridden
  const currentContext: AIContextState = {
    page: pageLabel,
    ...overrideContext,
  };

  const openTutor = useCallback((context?: AIContextState) => {
    if (context) {
      setOverrideContext((prev) => ({ ...prev, ...context }));
    }
    setIsOpen(true);
  }, []);

  const closeTutor = useCallback(() => {
    setIsOpen(false);
  }, []);

  const updateContext = useCallback((context: Partial<AIContextState>) => {
    setOverrideContext((prev) => ({ ...prev, ...context }));
  }, []);

  // Clear lesson context when navigating away from lessons
  React.useEffect(() => {
    if (!pathname?.startsWith('/learn/')) {
      setOverrideContext((prev) => {
        const next = { ...prev };
        delete next.lessonId;
        delete next.topic;
        delete next.extraContext;
        return next;
      });
    }
  }, [pathname]);

  return (
    <AITutorContext.Provider value={{ isOpen, openTutor, closeTutor, currentContext, updateContext }}>
      {children}
    </AITutorContext.Provider>
  );
}

export function useAITutor() {
  const ctx = useContext(AITutorContext);
  if (!ctx) throw new Error('useAITutor must be used within AITutorProvider');
  return ctx;
}
