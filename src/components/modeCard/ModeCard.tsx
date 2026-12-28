import { StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { colors, radius } from '../../theme/theme';
import type { IconName } from '../../types/quiz';
import { PressableScale } from '../pressableScale/PressableScale';

type ModeCardProps = {
  icon: IconName;
  title: string;
  description: string;
  onPress: () => void;
  width?: `${number}%`;
  /** The one mode that should stand out */
  isFeatured?: boolean;
  disabled?: boolean;
};

export function ModeCard({
  icon,
  title,
  description,
  onPress,
  width = '100%',
  isFeatured = false,
  disabled = false,
}: ModeCardProps) {
  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={`${title}. ${description}`}
      containerStyle={{ width }}
      style={[styles.card, isFeatured && styles.featured]}
    >
      <MaterialCommunityIcons
        name={icon}
        size={28}
        color={isFeatured ? colors.gold : disabled ? colors.controlBorder : colors.red}
      />
      <View style={styles.text}>
        <Text style={[styles.title, isFeatured && styles.featuredTitle]}>{title}</Text>
        <Text style={[styles.description, isFeatured && styles.featuredDescription]}>
          {description}
        </Text>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 64,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  featured: {
    minHeight: 76,
    paddingHorizontal: 16,
    borderColor: colors.red,
    backgroundColor: colors.red,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  description: {
    fontSize: 14,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  featuredTitle: {
    fontSize: 18,
    color: colors.textOnDark,
  },
  featuredDescription: {
    color: colors.textOnDark,
  },
});
