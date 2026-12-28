import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Button } from '../../components/button/Button';
import { DifficultyPicker } from '../../components/difficultyPicker/DifficultyPicker';
import { FadeIn } from '../../components/fadeIn/FadeIn';
import { ModeCard } from '../../components/modeCard/ModeCard';
import { Ornament } from '../../components/ornament/Ornament';
import { ProgressBar } from '../../components/progressBar/ProgressBar';
import { Screen } from '../../components/screen/Screen';
import { SearchField } from '../../components/searchField/SearchField';
import { SectionTitle } from '../../components/sectionTitle/SectionTitle';
import { Skyline } from '../../components/skyline/Skyline';
import { TopicCard } from '../../components/topicCard/TopicCard';
import { colors, contentMaxWidth, fonts, radius, spacing } from '../../theme/theme';
import type { DailyResult, Progress } from '../../types/progress';
import type { DifficultyFilter, Question, QuizMode, Topic } from '../../types/quiz';
import {
  DAILY_QUESTION_COUNT,
  filterByDifficulty,
  TOPIC_QUESTION_COUNT,
} from '../../utils/selectQuestions';
import { getStatistics, getWrongQuestions } from '../../utils/statistics';

type StartScreenProps = {
  topics: Topic[];
  allQuestions: Question[];
  records: Progress['records'];
  /** Today's result, if the daily quiz has been finished today */
  todaysResult: DailyResult | null;
  difficulty: DifficultyFilter;
  onChangeDifficulty: (difficulty: DifficultyFilter) => void;
  onSelectTopic: (topic: Topic) => void;
  onSelectMode: (mode: Exclude<QuizMode, 'topic'>) => void;
  onOpenProgress: () => void;
};

export function StartScreen({
  topics,
  allQuestions,
  records,
  todaysResult,
  difficulty,
  onChangeDifficulty,
  onSelectTopic,
  onSelectMode,
  onOpenProgress,
}: StartScreenProps) {
  const [search, setSearch] = useState('');
  const { width, fontScale } = useWindowDimensions();

  const { total, answered, accuracy } = getStatistics(allQuestions, records);
  const wrongCount = getWrongQuestions(allQuestions, records).length;

  // Two columns stop being readable on tiny screens or with very large text.
  const isNarrow = width < 340 || fontScale > 1.3;
  const cardWidth = isNarrow ? '100%' : '48.5%';

  const query = search.trim().toLowerCase();
  const visibleTopics = topics.filter((topic) =>
    `${topic.title} ${topic.description}`.toLowerCase().includes(query),
  );

  return (
    <Screen
      hero={
        <View style={styles.hero}>
          <View style={styles.overscroll} />
          <View style={styles.heroText}>
            <Text style={styles.title} accessibilityRole="header">
              RUSSIA QUIZ{'\n'}CHALLENGE
            </Text>
            <Text style={styles.subtitle}>
              Explore the History, Geography, Culture and Achievements of Russia.
            </Text>
          </View>
          <View style={[styles.skyline, { height: width < 600 ? 170 : 280 }]}>
            <Skyline />
          </View>
          <View style={styles.border}>
            <Ornament />
          </View>
        </View>
      }
    >
      <FadeIn>
        <View style={styles.progressCard}>
          <View style={styles.progressRow}>
            <Text style={styles.progressTitle}>
              {answered} of {total} questions answered
            </Text>
            {accuracy !== null && <Text style={styles.accuracy}>{accuracy}% correct</Text>}
          </View>
          <ProgressBar label="Overall progress" value={answered} max={total} />
          <Button title="View progress and scoreboard" variant="text" onPress={onOpenProgress} />
        </View>

        <View style={styles.daily}>
          <ModeCard
            isFeatured
            icon="calendar-star"
            title="Daily Russia Quiz"
            description={
              todaysResult
                ? `Today’s score: ${todaysResult.score} of ${todaysResult.total}. Play again for practice.`
                : `${DAILY_QUESTION_COUNT} new questions every day`
            }
            onPress={() => onSelectMode('daily')}
          />
        </View>

        <SectionTitle>Choose a difficulty</SectionTitle>
        <DifficultyPicker value={difficulty} onChange={onChangeDifficulty} />

        <SectionTitle>Quick play</SectionTitle>
        <View style={styles.grid}>
          <ModeCard
            width={cardWidth}
            icon="shuffle-variant"
            title="Random Quiz"
            description="10 questions"
            onPress={() => onSelectMode('random')}
          />
          <ModeCard
            width={cardWidth}
            icon="timer-outline"
            title="Timed Quiz"
            description="20s a question"
            onPress={() => onSelectMode('timed')}
          />
          <ModeCard
            width={cardWidth}
            icon="flag-checkered"
            title="Challenge"
            description="20 questions"
            onPress={() => onSelectMode('challenge20')}
          />
          <ModeCard
            width={cardWidth}
            icon="trophy-outline"
            title="Challenge"
            description="50 questions"
            onPress={() => onSelectMode('challenge50')}
          />
          <ModeCard
            icon="refresh"
            title="Review Wrong Answers"
            description={
              wrongCount === 0
                ? 'Questions you get wrong will appear here'
                : `${wrongCount} to try again, at all levels`
            }
            disabled={wrongCount === 0}
            onPress={() => onSelectMode('review')}
          />
        </View>

        <SectionTitle>Topics</SectionTitle>
        <Text style={styles.topicsNote}>
          Up to {TOPIC_QUESTION_COUNT} questions a quiz. New ones come first.
        </Text>
        <SearchField value={search} onChange={setSearch} />
        {visibleTopics.length === 0 && (
          <Text style={styles.empty}>
            No topics match “{search.trim()}”. Try a word such as “music” or “cities”.
          </Text>
        )}
        <View style={[styles.grid, styles.topics]}>
          {visibleTopics.map((topic) => {
            const questions = filterByDifficulty(topic.questions, difficulty);
            // Navy and red alternate like a chessboard in the full two-column grid.
            const position = topics.indexOf(topic);
            const isNavy = (Math.floor(position / 2) + position) % 2 === 0;
            return (
              <TopicCard
                key={topic.id}
                topic={topic}
                color={isNavy ? colors.navy : colors.red}
                width={cardWidth}
                questionCount={questions.length}
                answeredCount={getStatistics(questions, records).answered}
                onPress={() => onSelectTopic(topic)}
              />
            );
          })}
        </View>
      </FadeIn>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.navy,
  },
  // Keeps the area above the hero navy when the page is pulled down on iOS.
  overscroll: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: -600,
    height: 600,
    backgroundColor: colors.navy,
  },
  heroText: {
    width: '100%',
    maxWidth: contentMaxWidth,
    alignSelf: 'center',
    gap: spacing.sm,
    paddingHorizontal: 20,
    paddingTop: spacing.md,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '700',
    color: colors.textOnDark,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 23,
    color: colors.textOnDarkSecondary,
  },
  skyline: {
    marginTop: spacing.sm,
  },
  border: {
    paddingVertical: 4,
    backgroundColor: colors.red,
  },
  progressCard: {
    gap: 12,
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 4,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  progressRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: spacing.md,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
    color: colors.text,
  },
  accuracy: {
    fontSize: 16,
    fontVariant: ['tabular-nums'],
    color: colors.textSecondary,
  },
  daily: {
    marginTop: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  topics: {
    marginTop: 12,
  },
  topicsNote: {
    marginTop: -spacing.xs,
    marginBottom: 12,
    fontSize: 15,
    lineHeight: 21,
    color: colors.textSecondary,
  },
  empty: {
    marginTop: spacing.md,
    fontSize: 16,
    lineHeight: 24,
    color: colors.textSecondary,
  },
});
