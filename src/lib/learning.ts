import type { Lesson, LessonLevel, QuizAttempt, UserProgress } from '../types';
import { evaluateLevelUnlock } from '../data/unlockRequirements';

/** Grade authored questions on the server rather than accepting a client score. */
export function gradeQuiz(lesson: Lesson, answers: unknown, completedAt = new Date().toISOString()): QuizAttempt {
  if (!Array.isArray(answers) || answers.length !== lesson.quiz.length || !answers.length ||
      answers.some((answer, index) => !Number.isInteger(answer) || answer < 0 || answer >= lesson.quiz[index].options.length)) {
    throw new Error('Answer every quiz question using one of the available options.');
  }
  return {
    lessonId: lesson.id,
    correct: lesson.quiz.filter((question, index) => question.correctIndex === answers[index]).length,
    total: lesson.quiz.length,
    completedAt,
  };
}

export function latestAttempts(attempts: QuizAttempt[] = []): Map<string, QuizAttempt> {
  const latest = new Map<string, QuizAttempt>();
  for (const attempt of attempts) {
    const previous = latest.get(attempt.lessonId);
    if (!previous || previous.completedAt <= attempt.completedAt) latest.set(attempt.lessonId, attempt);
  }
  return latest;
}

/** Explainable rules, not a predictive ML model or a validated readiness score. */
export function recommendLesson(lessons: Lesson[], progress: Pick<UserProgress, 'completedLessonIds' | 'quizAttempts'>) {
  const latest = latestAttempts(progress.quizAttempts);
  const available = lessons.filter(lesson => evaluateLevelUnlock(lesson.level, progress.completedLessonIds, lessons).isUnlocked);
  const weak = available.filter(lesson => {
    const attempt = latest.get(lesson.id);
    return attempt && attempt.correct / attempt.total < 0.8;
  }).sort((a, b) => {
    const first = latest.get(a.id)!;
    const second = latest.get(b.id)!;
    return first.correct / first.total - second.correct / second.total || b.level - a.level || a.order - b.order;
  })[0];
  if (weak) {
    const attempt = latest.get(weak.id)!;
    return { lesson: weak, kind: 'review' as const, reason: `Your last check: ${attempt.correct}/${attempt.total} correct. Revisit this topic, then try the check again.` };
  }
  const next = available.find(lesson => !progress.completedLessonIds.includes(lesson.id));
  if (next) return { lesson: next, kind: 'continue' as const, reason: 'Your next unfinished lesson, with its prerequisites completed.' };
  return { lesson: lessons[lessons.length - 1], kind: 'complete' as const, reason: 'Your learning path is complete. Revisit a topic or try a practice scenario.' };
}

export function learningSignals(lessons: Lesson[], attempts: QuizAttempt[] = []) {
  const latest = latestAttempts(attempts);
  return ([1, 2, 3, 4, 5, 6] as LessonLevel[]).map(level => {
    const assessed = lessons.filter(lesson => lesson.level === level).flatMap(lesson => {
      const attempt = latest.get(lesson.id);
      return attempt ? [attempt] : [];
    });
    const correct = assessed.reduce((sum, attempt) => sum + attempt.correct, 0);
    const total = assessed.reduce((sum, attempt) => sum + attempt.total, 0);
    return { level, assessedLessons: assessed.length, correct, total, accuracy: total ? Math.round(correct / total * 100) : null };
  });
}
