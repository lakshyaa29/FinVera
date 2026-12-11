'use client';

import React from 'react';
import { useAITutor, AIContextState } from '../../context/AITutorContext';
import { Sparkles } from 'lucide-react';

interface AITutorButtonProps {
  lessonId?: string;
  topic?: string;
  extraContext?: string;
  variant?: 'floating' | 'inline';
  className?: string;
}

export function AITutorButton({ lessonId, topic, extraContext, variant = 'floating', className }: AITutorButtonProps) {
  const { openTutor } = useAITutor();

  const handleClick = () => {
    const ctx: AIContextState = {};
    if (lessonId) ctx.lessonId = lessonId;
    if (topic) ctx.topic = topic;
    if (extraContext) ctx.extraContext = extraContext;
    openTutor(Object.keys(ctx).length > 0 ? ctx : undefined);
  };

  if (variant === 'inline') {
    return (
      <button
        onClick={handleClick}
        className={`flex items-center gap-2 px-4 py-2 bg-[var(--lavender)] border-2 border-[var(--border)] rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all font-display font-black text-sm uppercase tracking-wider text-[var(--ink)] ${className ?? ''}`}
      >
        <Sparkles className="w-4 h-4" />
        <span>Ask Vera</span>
      </button>
    );
  }

  // Floating button — shown globally, position avoids mobile nav (bottom-20 on mobile, bottom-6 on desktop)
  return (
    <button
      onClick={handleClick}
      aria-label="Open Vera AI tutor"
      className={`fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 flex items-center gap-2 bg-[var(--lavender)] border-2 border-[var(--border)] rounded-full shadow-[4px_4px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_rgba(35,61,51,0.14)] transition-all group px-4 h-12 ${className ?? ''}`}
    >
      <Sparkles className="w-5 h-5 text-[var(--ink)] group-hover:scale-110 transition-transform" />
      <span className="font-display font-black text-sm uppercase tracking-wider text-[var(--ink)] hidden sm:block">Ask Vera</span>
      <span className="font-display font-black text-sm uppercase tracking-wider text-[var(--ink)] sm:hidden">Vera</span>
    </button>
  );
}
