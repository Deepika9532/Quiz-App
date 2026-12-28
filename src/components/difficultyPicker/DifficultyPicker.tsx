import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius } from '../../theme/theme';
import type { DifficultyFilter } from '../../types/quiz';

const options: { value: DifficultyFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

type DifficultyPickerProps = {
  value: DifficultyFilter;
  onChange: (value: DifficultyFilter) => void;
};

export function DifficultyPicker({ value, onChange }: DifficultyPickerProps) {
  return (
    <View style={styles.group} accessibilityRole="radiogroup" accessibilityLabel="Difficulty">
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            onPress={() => onChange(option.value)}
            style={[styles.option, isSelected && styles.selected]}
          >
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  option: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    borderRadius: 8,
  },
  selected: {
    backgroundColor: colors.navy,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  selectedLabel: {
    color: colors.textOnDark,
  },
});
