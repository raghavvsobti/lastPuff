/**
 * Brand palette from the design canvas. LastPuff slate blue is the action colour,
 * apricot is for wins only, a warm off-white is the background, and red is only for
 * SOS and emergency. Each token has a light and a dark value.
 */
import { useColorScheme } from 'react-native';

export const palette = {
  light: {
    background: '#F5F5F1',
    surface: '#FFFEFB',
    surfaceSunk: '#E8E9E5',
    border: 'rgba(23,36,58,0.10)',
    text: '#17243A',
    textSoft: '#4A5568',
    textMuted: '#5E6878',
    primary: '#3D5A80',
    primaryPressed: '#2B4263',
    onPrimary: '#FFFFFF',
    primaryTint: '#DCE5F0',
    onPrimaryTint: '#22364F',
    win: '#F0A35E',
    winSoft: '#FBE6D2',
    onWinSoft: '#5C3410',
    winIcon: '#9A4F12',
    sos: '#C2412D',
    sosPressed: '#9E2F20',
    onSos: '#FFFFFF',
    sosSoft: '#F9E3DE',
    onSosSoft: '#5A1A12',
    hero: '#22364F',
    onHero: '#FFFDF9',
    overlay: 'rgba(14,21,32,0.55)',
  },
  // Dark is its own palette: deep ink-slate surfaces in tonal steps, soft white text,
  // the same apricot for wins. Not an inversion of light.
  dark: {
    background: '#0E1520',
    surface: '#151E2B',
    surfaceSunk: '#1C2736',
    border: 'rgba(235,240,247,0.10)',
    text: '#EEF1F5',
    textSoft: '#C6CDD8',
    textMuted: '#93A0B2',
    primary: '#A9C1E0',
    primaryPressed: '#B8CDE7',
    onPrimary: '#14233A',
    primaryTint: '#1E2F47',
    onPrimaryTint: '#D6E2F1',
    win: '#F0A35E',
    winSoft: '#33220F',
    onWinSoft: '#F7C99A',
    winIcon: '#F0A35E',
    sos: '#B83628',
    sosPressed: '#C2412D',
    onSos: '#FFFFFF',
    sosSoft: '#3A1A14',
    onSosSoft: '#F9DDD6',
    hero: '#22364F',
    onHero: '#FFFDF9',
    overlay: 'rgba(0,0,0,0.6)',
  },
} as const;

export type Colors = { [K in keyof (typeof palette)['light']]: string };

export function useColors(): Colors {
  const scheme = useColorScheme();
  return palette[scheme === 'dark' ? 'dark' : 'light'];
}
