import { StyleSheet, Text } from 'react-native';

import { colors, fonts } from '../../theme/theme';

export function SectionTitle({ children }: { children: string }) {
  return (
    <Text style={styles.title} accessibilityRole="header">
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 32,
    marginBottom: 12,
    fontFamily: fonts.heading,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: colors.text,
  },
});
