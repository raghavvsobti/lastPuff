import { Platform } from 'react-native';
import { Stack } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';

import { app } from '@/content';
import { communityOpen } from '@/logic/community';
import { useApp } from '@/store';
import { useColors, useTypography } from '@/theme';

/**
 * Material's bottom navigation draws labels at 12sp, and with five tabs on a 360dp screen
 * the longest label ("Community") is cut to "Commun...". 10sp, the size iOS uses for tab
 * labels, lets it fit. Both states share one size so the selected label does not grow.
 * iOS keeps its own size.
 */
const ANDROID_LABEL_SIZE = Platform.OS === 'android' ? 10 : undefined;

/** The platform's real tab bar (UITabBar / Material bottom navigation). */
export function AppTabs() {
  const { fonts } = useTypography();
  const c = useColors();
  // Days 0 to 7: Home and Profile only. Progress, Community and Tools join after Day 7.
  const after = useApp((s) => communityOpen(s.program.completedAt));
  return (
    <NativeTabs
      backgroundColor={c.surface}
      tintColor={c.primary}
      disableTransparentOnScrollEdge
      labelVisibilityMode="labeled"
      rippleColor={c.border}
      iconColor={{ default: c.textMuted, selected: c.primary }}
      indicatorColor={c.primaryTint}
      labelStyle={{
        default: { color: c.textMuted, fontFamily: fonts.bodyMedium, fontSize: ANDROID_LABEL_SIZE },
        selected: { color: c.primary, fontFamily: fonts.bodySemi, fontSize: ANDROID_LABEL_SIZE },
      }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>{app.tabs.home}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
      </NativeTabs.Trigger>
      {/* Protected removes these tabs until Day 7 is done. A trigger marked `hidden` is added back as a placeholder tab. */}
      <Stack.Protected guard={after}>
        <NativeTabs.Trigger name="progress">
          <NativeTabs.Trigger.Label>{app.tabs.progress}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'chart.bar', selected: 'chart.bar.fill' }} md="bar_chart" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="community">
          <NativeTabs.Trigger.Label>{app.tabs.community}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'person.2', selected: 'person.2.fill' }} md="group" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="tools">
          <NativeTabs.Trigger.Label>{app.tabs.tools}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'lifepreserver', selected: 'lifepreserver.fill' }} md="support" />
        </NativeTabs.Trigger>
      </Stack.Protected>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>{app.tabs.profile}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'person.crop.circle', selected: 'person.crop.circle.fill' }} md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
