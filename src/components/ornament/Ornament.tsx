import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors } from '../../theme/theme';

const TILE = 24;
const TILE_COUNT = 60;

// One cross-stitch motif: a hollow diamond with a dot inside, and a small
// diamond between it and the next one.
const drawTile = (x: number) =>
  [
    `M${x + 9} 1l8 8-8 8-8-8z`,
    `M${x + 9} 5l-4 4 4 4 4-4z`,
    `M${x + 9} 7.5l1.5 1.5-1.5 1.5-1.5-1.5z`,
    `M${x + 21} 6l3 3-3 3-3-3z`,
  ].join('');

const path = Array.from({ length: TILE_COUNT }, (_, i) => drawTile(i * TILE)).join('');

/** A strip of traditional embroidery pattern that fills the available width. */
export function Ornament({ color = colors.gold }: { color?: string }) {
  return (
    <View
      style={styles.strip}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width={TILE * TILE_COUNT} height={18}>
        <Path d={path} fill={color} fillRule="evenodd" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    height: 18,
    overflow: 'hidden',
  },
});
