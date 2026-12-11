'use client';

import React, { useState, useRef, useEffect } from 'react';
import { readTutorEvents } from '../../lib/tutor-stream';
import { useAITutor } from '../../context/AITutorContext';
import { useUserState } from '../../context/UserStateContext';
import { X, Send, User, Sparkles, Loader2, RotateCcw } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  role: 'ai',
  content: "Hi! I'm Vera, your FinVera learning companion 👋\n\nAsk me anything about money — budgeting, investing, credit scores, mutual funds, or anything you're curious about. I'm here to help!",
};

const QUICK_ACTIONS = [
  { label: '💡 Explain simpler', prompt: 'Can you explain that in even simpler terms?' },
  { label: '🧠 Give an example', prompt: 'Can you give me a real-world Indian example of this?' },
  { label: '🎯 Quiz me', prompt: 'Quiz me on what we just discussed with a quick multiple-choice question.' },
  { label: '🔍 Go deeper', prompt: 'Can you explain this topic in more detail?' },
  { label: '📊 Show with numbers', prompt: 'Can you show me this concept with actual ₹ numbers?' },
  { label: '🎮 Give a scenario', prompt: 'Give me a real-life scenario where I would use this concept.' },
];

export function AIChatPanel() {
  const { isOpen, closeTutor, currentContext } = useAITutor();
  const { addAIInteraction } = useUserState();

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && currentContext.extraContext) setInput(currentContext.extraContext);
  }, [isOpen, currentContext.extraContext]);

  if (!isOpen) return null;

  const sendMessage = async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || isLoading) return;

    setInput('');
    setLastFailedPrompt(null);
    const newMsgs: ChatMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(newMsgs);
    setIsLoading(true);
    addAIInteraction();

    // Placeholder for streaming response — we'll append to it as chunks arrive
    const streamingMsgIndex = newMsgs.length;
    setMessages([...newMsgs, { role: 'ai', content: '' }]);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // Send last 6 messages (3 turns) — enough for follow-up context
          messages: newMsgs.slice(-6),
          context: currentContext,
        }),
      });

      // Handle non-streaming error responses (rate limit, bad request, etc.)
      const contentType = res.headers.get('Content-Type') || '';
      if (!res.ok || contentType.includes('application/json')) {
        const data = await res.json();
        const errMsg = data.error || data.reply || "Hmm, I didn't get a response. Please try again!";
        setLastFailedPrompt(trimmed);
        setMessages((prev) => {
          const updated = [...prev];
          updated[streamingMsgIndex] = { role: 'ai', content: errMsg };
          return updated;
        });
        return;
      }

      if (!res.body) throw new Error('No response body');
      const answer = await readTutorEvents(res.body, content => setMessages(previous => {
        const next = [...previous];
        next[streamingMsgIndex] = { role: 'ai', content };
        return next;
      }));
      setMessages(previous => {
        const next = [...previous];
        next[streamingMsgIndex] = { role: 'ai', content: answer };
        return next;
      });

    } catch {
      setLastFailedPrompt(trimmed);
      setMessages((prev) => {
        const updated = [...prev];
        updated[streamingMsgIndex] = {
          role: 'ai',
          content: "I'm having a little trouble connecting right now. Please try again in a moment!",
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetConversation = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput('');
    setLastFailedPrompt(null);
  };

  const pageLabel = currentContext.page || 'FinVera';

  return (
    <>
      {/* Backdrop on mobile */}
      <div
        className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        onClick={closeTutor}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-label="Vera — AI Financial Tutor"
        aria-modal="true"
        className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-[var(--surface)] border-l-4 border-[var(--border)] shadow-[-8px_0_0_rgba(23,23,23,0.08)] z-50 flex flex-col"
        style={{ animation: 'slideInFromRight 0.25s ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b-2 border-[var(--border)] bg-[var(--lavender-light)] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[var(--lavender)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[var(--ink)]" />
            </div>
            <div>
              <span className="font-display font-black uppercase tracking-widest text-[var(--ink)] text-sm leading-none block">Vera</span>
              <span className="text-[10px] font-mono text-[var(--muted)] leading-none">
                {currentContext.topic ? `📍 ${currentContext.topic}` : `📍 ${pageLabel}`}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={resetConversation}
              title="Start new conversation"
              className="p-1.5 hover:bg-[var(--tone-e5e5e5)] rounded transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-[var(--muted)]" />
            </button>
            <button
              onClick={closeTutor}
              title="Close"
              className="p-1.5 hover:bg-[var(--tone-e5e5e5)] rounded transition-colors"
            >
              <X className="w-5 h-5 text-[var(--ink)]" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 overscroll-contain">
          {messages.map((m, idx) => (
            // Don't render empty AI placeholder while we wait for first streaming chunk
            m.content === '' && m.role === 'ai' ? null : (
            <div key={idx} className={`flex gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div
                className={`w-7 h-7 flex-shrink-0 rounded-full border-2 border-[var(--border)] flex items-center justify-center ${
                  m.role === 'user' ? 'bg-[var(--lime)]' : 'bg-[var(--lavender)]'
                }`}
              >
                {m.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
              </div>
              <div
                className={`px-3 py-2.5 rounded-2xl border-2 border-[var(--border)] text-sm leading-relaxed max-w-[82%] whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-[var(--mint-light)] rounded-tr-sm'
                    : 'bg-[var(--bg)] rounded-tl-sm'
                }`}
              >
                {m.content}
              </div>
            </div>
            )
          ))}

          {/* Show typing indicator only while waiting for first token */}
          {isLoading && messages[messages.length - 1]?.content === '' && (
            <div className="flex gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[var(--lavender)] border-2 border-[var(--border)] flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="px-3 py-2.5 rounded-2xl rounded-tl-sm border-2 border-[var(--border)] bg-[var(--bg)] flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--tone-43685d)]" />
                <span className="text-sm text-[var(--muted)] font-medium">Vera is thinking…</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-3 py-2.5 border-t border-[var(--tone-e8e8e0)] flex flex-wrap gap-1.5 bg-[var(--surface-raised)] shrink-0">
          {lastFailedPrompt && (
            <button
              onClick={() => sendMessage(lastFailedPrompt)}
              disabled={isLoading}
              className="px-2 py-1 text-[11px] font-bold font-display uppercase tracking-wide bg-[var(--tone-ffe5b4)] border-2 border-[var(--border)] rounded shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-px hover:translate-y-px hover:shadow-none transition-all disabled:opacity-40 disabled:pointer-events-none"
            >
              🔄 Retry last question
            </button>
          )}
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.label}
              onClick={() => sendMessage(action.prompt)}
              disabled={isLoading}
              className="px-2 py-1 text-[11px] font-bold font-display uppercase tracking-wide bg-[var(--surface)] border-2 border-[var(--border)] rounded shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-px hover:translate-y-px hover:shadow-none transition-all disabled:opacity-40 disabled:pointer-events-none"
            >
              {action.label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 border-t-2 border-[var(--border)] bg-[var(--surface)] shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="flex gap-2 items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Ask Vera anything about money…"
              disabled={isLoading}
              className="flex-1 px-3 py-2.5 text-sm font-medium border-2 border-[var(--border)] rounded-xl focus:outline-none focus:border-[var(--lavender)] focus:ring-2 focus:ring-[var(--lavender)]/30 transition-all disabled:opacity-50 bg-[var(--surface-raised)]"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              className="p-2.5 bg-[var(--lavender)] border-2 border-[var(--border)] rounded-xl shadow-[2px_2px_0px_rgba(35,61,51,0.14)] disabled:opacity-40 disabled:pointer-events-none hover:translate-x-px hover:translate-y-px hover:shadow-none transition-all"
              aria-label="Send message"
            >
              <Send className="w-4 h-4 text-[var(--ink)]" />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideInFromRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}
