import { Platform } from 'react-native';

/** All shared colours, sizes and fonts. Change them here to restyle the app. */
export const colors = {
  navy: '#13294B',
  navyDeep: '#0B1B35',
  navyLight: '#2B4670',
  red: '#9B1B30',
  redPressed: '#7C1325',
  gold: '#D9B45B',
  white: '#FFFFFF',

  background: '#F2F4F9',
  surface: '#FFFFFF',
  border: '#D2D9E6',
  controlBorder: '#7A869C',
  text: '#13203A',
  textSecondary: '#4F5B73',
  textOnDark: '#FFFFFF',
  textOnDarkSecondary: '#D5DDEB',

  correct: '#17693C',
  correctBackground: '#E2F4E9',
  wrong: '#B3261E',
  wrongBackground: '#FCE9E7',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 4,
  md: 12,
};

/** A serif that every phone already has, used for titles. */
export const fonts = {
  heading: Platform.select({ ios: 'Georgia', default: 'serif' }),
};

/** Keeps lines readable on tablets. */
export const contentMaxWidth = 640;
