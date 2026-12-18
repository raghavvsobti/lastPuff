import { Image } from 'expo-image';
import type { ImageStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { type ThemeId, useThemeId, themes } from '@/theme';

// Static requires let Metro include the artwork in offline builds. Each cell is
// bundled separately so an icon never has to decode its original 4 x 4 sheet.
const art = {
  harbour: {
    start: require('@/assets/themes/harbour/start.jpg'),
    guide: require('@/assets/themes/harbour/guide.jpg'),
    flower: require('@/assets/themes/harbour/flower.jpg'),
    home: require('@/assets/themes/harbour/home.jpg'),
    heart: require('@/assets/themes/harbour/heart.jpg'),
    brain: require('@/assets/themes/harbour/brain.jpg'),
    wave: require('@/assets/themes/harbour/wave.jpg'),
    moon: require('@/assets/themes/harbour/moon.jpg'),
    award: require('@/assets/themes/harbour/award.jpg'),
    savings: require('@/assets/themes/harbour/savings.jpg'),
  },
  sienna: {
    start: require('@/assets/themes/sienna/start.jpg'),
    guide: require('@/assets/themes/sienna/guide.jpg'),
    flower: require('@/assets/themes/sienna/flower.jpg'),
    home: require('@/assets/themes/sienna/home.jpg'),
    heart: require('@/assets/themes/sienna/heart.jpg'),
    brain: require('@/assets/themes/sienna/brain.jpg'),
    wave: require('@/assets/themes/sienna/wave.jpg'),
    moon: require('@/assets/themes/sienna/moon.jpg'),
    award: require('@/assets/themes/sienna/award.jpg'),
    savings: require('@/assets/themes/sienna/savings.jpg'),
  },
  nocturne: {
    start: require('@/assets/themes/nocturne/start.jpg'),
    guide: require('@/assets/themes/nocturne/guide.jpg'),
    flower: require('@/assets/themes/nocturne/flower.jpg'),
    home: require('@/assets/themes/nocturne/home.jpg'),
    heart: require('@/assets/themes/nocturne/heart.jpg'),
    brain: require('@/assets/themes/nocturne/brain.jpg'),
    wave: require('@/assets/themes/nocturne/wave.jpg'),
    moon: require('@/assets/themes/nocturne/moon.jpg'),
    award: require('@/assets/themes/nocturne/award.jpg'),
    savings: require('@/assets/themes/nocturne/savings.jpg'),
  },
  pulse: {
    start: require('@/assets/themes/pulse/start.jpg'),
    guide: require('@/assets/themes/pulse/guide.jpg'),
    flower: require('@/assets/themes/pulse/flower.jpg'),
    home: require('@/assets/themes/pulse/home.jpg'),
    heart: require('@/assets/themes/pulse/heart.jpg'),
    brain: require('@/assets/themes/pulse/brain.jpg'),
    wave: require('@/assets/themes/pulse/wave.jpg'),
    moon: require('@/assets/themes/pulse/moon.jpg'),
    award: require('@/assets/themes/pulse/award.jpg'),
    savings: require('@/assets/themes/pulse/savings.jpg'),
  },
  bloom: {
    start: require('@/assets/themes/bloom/start.jpg'),
    guide: require('@/assets/themes/bloom/guide.jpg'),
    flower: require('@/assets/themes/bloom/flower.jpg'),
    home: require('@/assets/themes/bloom/home.jpg'),
    heart: require('@/assets/themes/bloom/heart.jpg'),
    brain: require('@/assets/themes/bloom/brain.jpg'),
    wave: require('@/assets/themes/bloom/wave.jpg'),
    moon: require('@/assets/themes/bloom/moon.jpg'),
    award: require('@/assets/themes/bloom/award.jpg'),
    savings: require('@/assets/themes/bloom/savings.jpg'),
  },
  grove: {
    start: require('@/assets/themes/grove/start.jpg'),
    guide: require('@/assets/themes/grove/guide.jpg'),
    flower: require('@/assets/themes/grove/flower.jpg'),
    home: require('@/assets/themes/grove/home.jpg'),
    heart: require('@/assets/themes/grove/heart.jpg'),
    brain: require('@/assets/themes/grove/brain.jpg'),
    wave: require('@/assets/themes/grove/wave.jpg'),
    moon: require('@/assets/themes/grove/moon.jpg'),
    award: require('@/assets/themes/grove/award.jpg'),
    savings: require('@/assets/themes/grove/savings.jpg'),
  },
} satisfies Record<ThemeId, Record<string, number>>;

export type ArtKey = 'lungs' | keyof (typeof art)[ThemeId];

export function ThemeArt({ name, style }: { name: ArtKey; style: ImageStyle }) {
  const id = useThemeId();
  if (name === 'lungs') {
    const c = themes[id];
    return (
      <Svg width={typeof style.width === 'number' ? style.width : 72} height={typeof style.height === 'number' ? style.height : 72} viewBox="0 0 64 64" accessible={false}>
        <Path fill={c.primaryTint} d="M32 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64" />
        <Path fill={c.primary} d="M26 17C19 16 10 32 10 46Q10 54 21 50L26 48Q29 47 29 41V23Q29 17 26 17M38 17C45 16 54 32 54 46Q54 54 43 50L38 48Q35 47 35 41V23Q35 17 38 17" />
        <Path fill="none" stroke={c.onPrimaryTint} strokeLinecap="round" strokeWidth={3} d="M32 11V25M28 29L32 25L36 29" />
        <Path fill="none" stroke={c.onPrimary} strokeLinecap="round" strokeWidth={2.5} d="M28 29L21 36M36 29L43 36M24 33V40M40 33V40" />
      </Svg>
    );
  }
  return (
    <Image
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      source={art[id][name]}
      contentFit="cover"
      style={style}
    />
  );
}

export const healthArt: Partial<Record<string, ArtKey>> = {
  Heart: 'heart', Brain: 'brain', Lungs: 'lungs', Wind: 'lungs',
  Moon: 'moon', Calendar: 'savings', Ribbon: 'award',
};
