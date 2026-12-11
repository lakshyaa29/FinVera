import React, { useEffect, useState } from 'react';
import { useUserState } from '../../context/UserStateContext';

export function ComboIndicator() {
  const { progress } = useUserState();
  const [show, setShow] = useState(false);
  const [lastCombo, setLastCombo] = useState(progress.comboCount);

  useEffect(() => {
    if (progress.comboCount > lastCombo && progress.comboCount >= 3) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 3000);
      setLastCombo(progress.comboCount);
      return () => clearTimeout(timer);
    } else if (progress.comboCount < lastCombo) {
      setLastCombo(progress.comboCount);
    }
  }, [progress.comboCount, lastCombo]);

  if (!show) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top-10 fade-in duration-500">
      <div className="bg-[var(--ink)] text-[var(--surface)] px-6 py-3 rounded-full font-display font-black text-xl flex items-center gap-3 shadow-[0px_4px_20px_rgba(23,23,23,0.3)]">
        <span className="text-[var(--warning)] text-2xl">🔥</span>
        <span>{progress.comboCount} COMBO!</span>
        <span className="text-[var(--positive)]">+20 XP BONUS</span>
      </div>
    </div>
  );
}
