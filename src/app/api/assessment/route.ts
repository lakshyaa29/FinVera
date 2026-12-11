import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '../../../lib/auth';
import { getUserFullData, updateUserProgress } from '../../../lib/db';
import { ALL_LESSONS } from '../../../data/lessonsData';
import { evaluateLevelUnlock } from '../../../data/unlockRequirements';
import { gradeQuiz, recommendLesson } from '../../../lib/learning';

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session?.userId) return NextResponse.json({ error: 'Please sign in to save your check.' }, { status: 401 });
  let body;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: 'Provide a valid quiz submission.' }, { status: 400 }); }
  const lesson = ALL_LESSONS.find(item => item.id === body?.lessonId);
  if (!lesson) return NextResponse.json({ error: 'Lesson not found.' }, { status: 400 });
  let attempt;
  try { attempt = gradeQuiz(lesson, body.answers); }
  catch (error) { return NextResponse.json({ error: (error as Error).message }, { status: 400 }); }
  try {
    const user = await getUserFullData(session.userId);
    if (!user) return NextResponse.json({ error: 'Learner not found.' }, { status: 401 });
    if (!evaluateLevelUnlock(lesson.level, user.progress.completedLessonIds, ALL_LESSONS).isUnlocked) {
      return NextResponse.json({ error: 'Complete the prerequisites before this check.' }, { status: 403 });
    }
    const progress = await updateUserProgress(session.userId, current => ({ quizAttempts: [...(current.quizAttempts || []), attempt].slice(-120) }));
    const recommended = recommendLesson(ALL_LESSONS, progress);
    return NextResponse.json({ attempt, quizAttempts: progress.quizAttempts, recommendation: { lessonId: recommended.lesson.id, kind: recommended.kind, reason: recommended.reason } });
  } catch {
    return NextResponse.json({ error: 'Your check could not be saved. Please try again.' }, { status: 503 });
  }
}
