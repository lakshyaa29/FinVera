'use client';

import React from 'react';
import Link from 'next/link';
import { AppShell } from '../../components/layout/AppShell';
import { Gamepad2, ArrowRight, Fish, Search, Calculator, ShieldAlert } from 'lucide-react';
import { useUserState } from '../../context/UserStateContext';

const GAMES = [
  {
    id: 'money-word-hunt',
    title: 'Money Word Hunt',
    description: 'Find the financial terms. Unlock their meaning.',
    icon: Search,
    color: 'bg-[var(--tone-dec9cf)]',
    href: '/games/money-word-hunt',
    skills: ['Terminology', 'Definitions'],
    time: '5 mins',
    difficulty: 'Easy to Hard',
  },
  {
    id: 'finance-fishing',
    title: 'Finance Fishing',
    description: 'Catch the right answer. Learn why it matters.',
    icon: Fish,
    color: 'bg-[var(--tone-abc8d1)]',
    href: '/games/finance-fishing',
    skills: ['Concepts', 'Quick Thinking'],
    time: '3 mins',
    difficulty: 'Variable',
  },
  {
    id: 'budget-basket',
    title: 'Budget Basket',
    description: 'Make your money last. Balance needs and goals.',
    icon: Calculator,
    color: 'bg-[var(--yellow)]',
    href: '/games/budget-basket',
    skills: ['Budgeting', 'Prioritization'],
    time: '5-10 mins',
    difficulty: 'Medium',
  },
  {
    id: 'investment-detective',
    title: 'Investment Detective',
    description: 'Investigate suspicious offers. Learn to spot financial scams.',
    icon: ShieldAlert,
    color: 'bg-[var(--lime)]',
    href: '/games/investment-detective',
    skills: ['Fraud Awareness', 'Critical Thinking'],
    time: '5 mins',
    difficulty: 'Medium',
  },
];

export default function GameCenterPage() {
  const { progress } = useUserState();

  return (
    <AppShell>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-[var(--border)]">
          <div>
            <span className="nb-tag bg-[var(--yellow)] text-[var(--ink)] mb-2">
              PLAY & LEARN
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-[var(--ink)] tracking-tight">
              Game Center
            </h1>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 font-medium">
              Interactive mini-games to test your financial knowledge and earn XP.
            </p>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GAMES.map((game) => {
            const Icon = game.icon;
            // We can add logic to check if they have a completion badge in the future
            return (
              <div
                key={game.id}
                className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl overflow-hidden shadow-[4px_4px_0px_rgba(35,61,51,0.14)] flex flex-col transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(35,61,51,0.14)]"
              >
                {/* Visual Header */}
                <div className={`${game.color} h-24 border-b-3 border-[var(--border)] flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10 pattern-dots" />
                  <Icon className="w-12 h-12 text-[var(--ink)] stroke-[2.5]" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-black text-2xl text-[var(--ink)] mb-2">
                    {game.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] font-medium mb-4">
                    {game.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-[10px] font-mono font-bold px-2 py-1 bg-[var(--surface-raised)] border border-[var(--border)] rounded">
                      {game.time}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-1 bg-[var(--surface-raised)] border border-[var(--border)] rounded">
                      {game.difficulty}
                    </span>
                    {game.skills.map(skill => (
                      <span key={skill} className="text-[10px] font-mono font-bold px-2 py-1 bg-[var(--surface-raised)] border border-[var(--border)] rounded text-emerald-700">
                        + {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <Link
                      href={game.href}
                      className="w-full nb-btn nb-btn-black py-3 px-4 flex items-center justify-center gap-2 text-sm"
                    >
                      <Gamepad2 className="w-4 h-4" />
                      <span>Play Now</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
