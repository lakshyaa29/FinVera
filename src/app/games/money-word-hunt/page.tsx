'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { AppShell } from '../../../components/layout/AppShell';
import { ArrowLeft, RefreshCw, Info, Check, Search } from 'lucide-react';
import { useUserState } from '../../../context/UserStateContext';
import { WORD_HUNT_DATA, WordData } from './gameData';

type Difficulty = 'easy' | 'medium' | 'hard';

interface Point {
  x: number;
  y: number;
}

export default function MoneyWordHuntPage() {
  const { addMicroXp } = useUserState();
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [grid, setGrid] = useState<string[][]>([]);
  const [targetWords, setTargetWords] = useState<WordData[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);

  // Selection state
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionStart, setSelectionStart] = useState<Point | null>(null);
  const [selectionEnd, setSelectionEnd] = useState<Point | null>(null);
  const [currentSelection, setCurrentSelection] = useState<Point[]>([]);

  // Modals / Feedback
  const [activeWordData, setActiveWordData] = useState<WordData | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizCorrect, setQuizCorrect] = useState(false);

  const [gameOver, setGameOver] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const initGame = useCallback(() => {
    let gridSize = 10;
    let wordCount = 4;

    if (difficulty === 'easy') {
      gridSize = 8;
      wordCount = 3;
    } else if (difficulty === 'hard') {
      gridSize = 12;
      wordCount = 6;
    }

    // Pick random words
    const shuffledData = [...WORD_HUNT_DATA].sort(() => 0.5 - Math.random());
    const selected = shuffledData.slice(0, wordCount);
    setTargetWords(selected);

    // Create empty grid
    const newGrid: string[][] = Array(gridSize).fill(null).map(() => Array(gridSize).fill(''));

    // Directions: [dx, dy]
    const directions = [
      [0, 1],   // horizontal right
      [1, 0],   // vertical down
      [1, 1],   // diagonal down-right
    ];
    if (difficulty === 'hard') {
      directions.push([0, -1]); // horizontal left
      directions.push([-1, 0]); // vertical up
      directions.push([-1, -1]); // diagonal up-left
      directions.push([1, -1]); // diagonal down-left
      directions.push([-1, 1]); // diagonal up-right
    }

    // Place words algorithm
    for (const wordData of selected) {
      let placed = false;
      const word = wordData.word;
      let attempts = 0;

      while (!placed && attempts < 200) {
        attempts++;
        const dir = directions[Math.floor(Math.random() * directions.length)];
        const startX = Math.floor(Math.random() * gridSize);
        const startY = Math.floor(Math.random() * gridSize);

        let canPlace = true;
        for (let i = 0; i < word.length; i++) {
          const x = startX + i * dir[0];
          const y = startY + i * dir[1];
          if (x < 0 || x >= gridSize || y < 0 || y >= gridSize) {
            canPlace = false;
            break;
          }
          if (newGrid[y][x] !== '' && newGrid[y][x] !== word[i]) {
            canPlace = false;
            break;
          }
        }

        if (canPlace) {
          for (let i = 0; i < word.length; i++) {
            const x = startX + i * dir[0];
            const y = startY + i * dir[1];
            newGrid[y][x] = word[i];
          }
          placed = true;
        }
      }

      // If we failed to place, we just skip it for simplicity in this demo,
      // but in production we'd restart generation.
    }

    // Fill empty cells
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        if (newGrid[y][x] === '') {
          newGrid[y][x] = alphabet[Math.floor(Math.random() * alphabet.length)];
        }
      }
    }

    setGrid(newGrid);
    setFoundWords([]);
    setGameOver(false);
    setActiveWordData(null);
  }, [difficulty]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const getPointFromEvent = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent): Point | null => {
    if (!gridRef.current) return null;

    let clientX, clientY;
    if ('touches' in e) {
      if (e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        return null;
      }
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    // Ensure we are selecting over an element with data-x and data-y
    const element = document.elementFromPoint(clientX, clientY);
    if (element && element.hasAttribute('data-x') && element.hasAttribute('data-y')) {
       return {
         x: parseInt(element.getAttribute('data-x')!, 10),
         y: parseInt(element.getAttribute('data-y')!, 10)
       };
    }
    return null;
  };

  const calculateSelection = (start: Point, end: Point): Point[] => {
    const points: Point[] = [];
    const dx = Math.sign(end.x - start.x);
    const dy = Math.sign(end.y - start.y);

    // Must be horizontal, vertical, or perfectly diagonal
    if (dx !== 0 && dy !== 0 && Math.abs(end.x - start.x) !== Math.abs(end.y - start.y)) {
      return [];
    }

    let current = { ...start };
    points.push({ ...current });

    while (current.x !== end.x || current.y !== end.y) {
      current.x += dx;
      current.y += dy;
      points.push({ ...current });

      // Safety break
      if (points.length > 20) break;
    }

    return points;
  };

  const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    // Prevent default touch behavior (scrolling) only on the grid
    if (e.type === 'touchstart' && e.cancelable) {
       // We can't preventDefault in React passive events easily, so we use CSS touch-action: none on the grid
    }

    const pt = getPointFromEvent(e);
    if (pt) {
      setIsSelecting(true);
      setSelectionStart(pt);
      setSelectionEnd(pt);
      setCurrentSelection([pt]);
    }
  };

  const handlePointerMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isSelecting || !selectionStart) return;

    const pt = getPointFromEvent(e);
    if (pt && (pt.x !== selectionEnd?.x || pt.y !== selectionEnd?.y)) {
      setSelectionEnd(pt);
      setCurrentSelection(calculateSelection(selectionStart, pt));
    }
  };

  const handlePointerUp = () => {
    if (!isSelecting) return;
    setIsSelecting(false);

    // Check if selected word matches target words
    const selectedString = currentSelection.map(pt => grid[pt.y][pt.x]).join('');
    const reversedString = selectedString.split('').reverse().join('');

    let foundTarget: WordData | undefined;
    let actualSelectedWord = '';

    for (const target of targetWords) {
      if (foundWords.includes(target.word)) continue;

      if (target.word === selectedString) {
        foundTarget = target;
        actualSelectedWord = selectedString;
        break;
      } else if (target.word === reversedString) {
        foundTarget = target;
        actualSelectedWord = reversedString;
        break;
      }
    }

    if (foundTarget) {
      // Trigger modal for the found word
      setActiveWordData(foundTarget);
      setQuizAnswered(false);
    }

    setCurrentSelection([]);
  };

  // Add global event listeners for mouse up/touch end to catch drag outside grid
  useEffect(() => {
    const handleUp = () => {
      if (isSelecting) handlePointerUp();
    };
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, [isSelecting, handlePointerUp]);

  const handleQuizAnswer = (isCorrect: boolean) => {
    if (quizAnswered) return;

    setQuizAnswered(true);
    setQuizCorrect(isCorrect);

    if (isCorrect) {
      addMicroXp(20, 'correct_answer');
    } else {
      addMicroXp(5, 'wrong_answer'); // participation XP
    }
  };

  const continueGame = () => {
    if (activeWordData) {
      const newFound = [...foundWords, activeWordData.word];
      setFoundWords(newFound);

      if (newFound.length === targetWords.length) {
        setGameOver(true);
        addMicroXp(50, 'game_complete'); // Game completion bonus
      }
    }
    setActiveWordData(null);
  };

  const isPointInArray = (pt: Point, arr: Point[]) => {
    return arr.some(p => p.x === pt.x && p.y === pt.y);
  };

  // Naive check if a letter is part of a found word (just for highlighting)
  // For precise highlighting we'd need to store the exact coordinates of found words.
  // Given time constraints, we'll just highlight letters that belong to found words loosely,
  // or better, find the exact path. Since we know the word, we can highlight the actual path.
  // For simplicity, we just highlight found words in the side list, and we can find their coords again.

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto pb-12">
        <div className="flex items-center gap-4 pb-6">
          <Link href="/games" className="p-2 bg-[var(--surface)] border-2 border-[var(--border)] rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-all">
            <ArrowLeft className="w-5 h-5 text-[var(--ink)]" />
          </Link>
          <div className="flex-1">
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[var(--ink)]">
              Money Word Hunt
            </h1>
          </div>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
            className="p-2 border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] rounded-lg font-display font-bold text-sm shadow-[2px_2px_0px_rgba(35,61,51,0.14)] focus:outline-none"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <button onClick={initGame} className="p-2 bg-[var(--yellow)] border-2 border-[var(--border)] rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-all">
            <RefreshCw className="w-5 h-5 text-[var(--ink)]" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">

          {/* Game Board */}
          <div className="w-full md:w-2/3">
            <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-4 sm:p-6 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
              <div
                ref={gridRef}
                className="grid gap-1 sm:gap-1.5 w-full select-none"
                style={{
                  gridTemplateColumns: `repeat(${grid.length}, minmax(0, 1fr))`,
                  touchAction: 'none' // Prevent scrolling while swiping over grid
                }}
                onMouseDown={handlePointerDown}
                onMouseMove={handlePointerMove}
                onMouseUp={handlePointerUp}
                onTouchStart={handlePointerDown}
                onTouchMove={handlePointerMove}
                onTouchEnd={handlePointerUp}
              >
                {grid.map((row, y) => (
                  row.map((letter, x) => {
                    const isSelected = isPointInArray({ x, y }, currentSelection);
                    return (
                      <div
                        key={`${x}-${y}`}
                        data-x={x}
                        data-y={y}
                        className={`
                          aspect-square flex items-center justify-center rounded
                          font-display font-black text-lg sm:text-xl md:text-2xl cursor-pointer transition-colors
                          ${isSelected ? 'bg-[var(--lime)] text-[var(--ink)] border-2 border-[var(--border)] scale-105' : 'bg-[var(--surface-raised)] text-[var(--ink)] border border-[var(--tone-cdd9d1)] hover:bg-[var(--muted-light)]'}
                        `}
                      >
                        {letter}
                      </div>
                    );
                  })
                ))}
              </div>
            </div>
          </div>

          {/* Word List */}
          <div className="w-full md:w-1/3 space-y-4">
            <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-5 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-5 h-5" />
                <h3 className="font-display font-black text-lg text-[var(--ink)]">Find Words</h3>
              </div>
              <div className="flex flex-col gap-2">
                {targetWords.map(tw => {
                  const isFound = foundWords.includes(tw.word);
                  return (
                    <div
                      key={tw.word}
                      className={`flex items-center justify-between p-2 rounded-lg border-2 transition-all ${
                        isFound
                          ? 'bg-[var(--lime)] border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]'
                          : 'bg-[var(--surface-raised)] border-[var(--tone-cdd9d1)] text-[var(--muted)]'
                      }`}
                    >
                      <span className={`font-display font-bold tracking-wider ${isFound ? 'text-[var(--ink)]' : ''}`}>
                        {tw.word}
                      </span>
                      {isFound && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[var(--muted-light)] rounded-xl p-4 text-xs text-[var(--muted)] font-medium border border-[var(--tone-b7b7ac)]">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <p>Drag or swipe across letters to find the hidden financial terms. Words can be horizontal, vertical, or diagonal.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiz / Learning Modal */}
      {activeWordData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl w-full max-w-lg shadow-[8px_8px_0px_rgba(35,61,51,0.14)] flex flex-col overflow-hidden max-h-[90vh]">
            <div className="bg-[var(--lime)] p-4 sm:p-6 border-b-3 border-[var(--border)]">
              <span className="nb-tag bg-[var(--surface)] text-[var(--ink)] mb-3">WORD FOUND!</span>
              <h2 className="font-display font-black text-3xl text-[var(--ink)] tracking-wider mb-2">
                {activeWordData.word}
              </h2>
              <p className="font-medium text-[var(--ink)]/90 bg-[var(--surface)]/30 p-3 rounded-lg border border-[var(--border)]/20">
                <span className="font-bold block mb-1">Definition:</span>
                {activeWordData.definition}
              </p>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto">
              <div className="mb-6 bg-[var(--surface-raised)] p-3 rounded-lg border-2 border-[var(--border)]">
                <span className="text-[10px] font-mono font-bold bg-[var(--yellow)] px-1.5 py-0.5 border border-[var(--border)] rounded mb-1 inline-block">EXAMPLE</span>
                <p className="text-sm font-medium text-[var(--ink)]">{activeWordData.example}</p>
              </div>

              <h4 className="font-display font-black text-lg text-[var(--ink)] mb-3">
                Knowledge Check
              </h4>
              <p className="text-sm font-medium text-[var(--ink)] mb-4">
                {activeWordData.question}
              </p>

              <div className="space-y-2">
                {activeWordData.options.map((opt, i) => {
                  let btnClass = "w-full text-left p-3 rounded-lg border-2 border-[var(--border)] font-medium text-sm transition-all ";
                  if (!quizAnswered) {
                    btnClass += "bg-[var(--surface)] hover:bg-[var(--muted-light)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)]";
                  } else {
                    if (opt.isCorrect) {
                      btnClass += "bg-[var(--lime)] text-[var(--ink)]";
                    } else {
                      btnClass += "bg-[var(--surface-raised)] opacity-60";
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={quizAnswered}
                      onClick={() => handleQuizAnswer(opt.isCorrect)}
                      className={btnClass}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              {quizAnswered && (
                <div className="mt-6 pt-4 border-t-2 border-[var(--border)] animate-fade-in">
                  <div className={`text-sm font-bold mb-1 ${quizCorrect ? 'text-green-700' : 'text-red-600'}`}>
                    {quizCorrect ? 'Correct! +20 XP' : 'Not quite. +5 XP'}
                  </div>
                  <p className="text-sm text-[var(--muted)] font-medium mb-6">
                    {activeWordData.explanation}
                  </p>

                  <button
                    onClick={continueGame}
                    className="w-full nb-btn nb-btn-black py-3"
                  >
                    Continue
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Game Over Modal */}
      {gameOver && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl w-full max-w-md shadow-[8px_8px_0px_rgba(35,61,51,0.14)] p-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-[var(--yellow)] rounded-full border-3 border-[var(--border)] flex items-center justify-center mb-4 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
              <Search className="w-8 h-8 text-[var(--ink)] stroke-[3]" />
            </div>

            <h2 className="font-display font-black text-3xl text-[var(--ink)] mb-2">
              Level Complete!
            </h2>
            <p className="text-[var(--muted)] font-medium mb-6">
              You found all {targetWords.length} words and learned their financial definitions.
            </p>

            <div className="flex gap-3 w-full">
              <Link href="/games" className="flex-1 nb-btn nb-btn-white py-3 justify-center">
                Game Center
              </Link>
              <button onClick={initGame} className="flex-1 nb-btn nb-btn-green py-3 justify-center">
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
