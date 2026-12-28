import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { emptyProgress, type Progress, type ScoreEntry } from '../types/progress';
import type { Quiz } from '../types/quiz';
import { getDateKey } from '../utils/date';

const STORAGE_KEY = 'russia-quiz-progress-v1';
const SCOREBOARD_SIZE = 10;

const getPercent = ({ score, total }: ScoreEntry) => score / total;

/** Most correct answers first, then the higher percentage, then the newer. */
export function compareScores(a: ScoreEntry, b: ScoreEntry): number {
  return (
    b.score - a.score ||
    getPercent(b) - getPercent(a) ||
    b.finishedAt.localeCompare(a.finishedAt)
  );
}

async function loadProgress(): Promise<Progress> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    return saved ? { ...emptyProgress, ...JSON.parse(saved) } : emptyProgress;
  } catch {
    // Unreadable data should not stop the app from opening.
    return emptyProgress;
  }
}

/** The player's saved history. It is written to the phone after every change. */
export function useProgress() {
  // null until the saved data has been read
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  useEffect(() => {
    if (!progress) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress)).catch(() => {
      // The quiz still works if the phone cannot save, for example when full.
    });
  }, [progress]);

  const recordAnswer = (questionId: string, isCorrect: boolean) => {
    setProgress((current) => {
      if (!current) return current;
      const old = current.records[questionId];
      const record = {
        correct: (old?.correct ?? 0) + (isCorrect ? 1 : 0),
        incorrect: (old?.incorrect ?? 0) + (isCorrect ? 0 : 1),
        lastWasCorrect: isCorrect,
      };
      return { ...current, records: { ...current.records, [questionId]: record } };
    });
  };

  const recordResult = (quiz: Quiz, score: number, total: number) => {
    const now = new Date();
    const finishedAt = now.toISOString();
    const today = getDateKey(now);

    setProgress((current) => {
      if (!current) return current;
      const entry: ScoreEntry = {
        id: `${finishedAt}-${current.scores.length}`,
        title: quiz.title,
        difficulty: quiz.difficulty,
        score,
        total,
        finishedAt,
      };
      // Only the first try at a daily quiz counts for that day.
      const isFirstDaily = quiz.mode === 'daily' && current.daily?.date !== today;
      return {
        ...current,
        // Review quizzes repeat known questions, so they do not earn a place.
        scores:
          quiz.mode === 'review'
            ? current.scores
            : [...current.scores, entry].sort(compareScores).slice(0, SCOREBOARD_SIZE),
        daily: isFirstDaily ? { date: today, score, total } : current.daily,
      };
    });
  };

  return {
    progress,
    recordAnswer,
    recordResult,
    resetProgress: () => setProgress(emptyProgress),
  };
}
