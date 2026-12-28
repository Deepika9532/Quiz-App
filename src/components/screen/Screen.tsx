import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, contentMaxWidth, spacing } from '../../theme/theme';

type ScreenProps = {
  children: ReactNode;
  /** Navy bar that stays above the content while it scrolls. */
  header?: ReactNode;
  /** Full-width area that scrolls together with the content. */
  hero?: ReactNode;
  /** Stays at the bottom, within reach of the thumb. */
  footer?: ReactNode;
};

/** Shared page frame. Keeps content clear of the notch and system buttons. */
export function Screen({ children, header, hero, footer }: ScreenProps) {
  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.top}>
        {header && <View style={[styles.column, styles.header]}>{header}</View>}
      </SafeAreaView>
      <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.body}>
        <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled">
          {hero}
          <View style={[styles.column, styles.content]}>{children}</View>
        </ScrollView>
        {footer && <View style={[styles.column, styles.footer]}>{footer}</View>}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  top: {
    backgroundColor: colors.navy,
  },
  body: {
    flex: 1,
  },
  column: {
    width: '100%',
    maxWidth: contentMaxWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: spacing.xs,
    paddingBottom: spacing.md,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingVertical: spacing.lg,
  },
  footer: {
    gap: spacing.sm,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
});
