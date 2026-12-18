import { router } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Contours } from '@/components/contours';
import { ProgressBar } from '@/components/controls';
import { Icon, TIMELINE_ICONS } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { after, app, generated } from '@/content';
import { useNow } from '@/hooks/use-now';
import { Art } from '@/illustrations';
import { fill } from '@/logic/copy';
import { goalState } from '@/logic/money';
import { isVapeOnly } from '@/logic/smoking';
import { useApp } from '@/store';
import { derive } from '@/store/derived';
import { shadows, spacing, useColors, useTypography } from '@/theme';

export default function ProgressTab() {
  const { radius } = useTypography();
  const c = useColors();
  const now = useNow();
  const { width, fontScale } = useWindowDimensions();
  const s = useApp((x) => x);
  const vapeOnly = isVapeOnly(s.products ?? []);
  const d = derive(s, now);
  const p = after.progress;
  const goal = goalState(s.goal, d.saved);
  const upd = s.numbers?.usesPerDay ?? 0;

  // The copy's line counts in days only. Less than a day away, show the timeline's hours line, then the win.
  const nextWinTitle = d.nextWin ? fill(d.nextWin.win.text, { 'money saved': d.savedText }) : undefined;
  const nextWinLines = !d.nextWin
    ? []
    : d.nextWin.inHours !== undefined
      ? [fill(after.timeline.comingHours, { hours: d.nextWin.inHours }), nextWinTitle]
      : [fill(p.healing.line, { N: d.nextWin.inDays, 'next win title': nextWinTitle })];

  return (
    <Screen contentStyle={{ paddingBottom: spacing.xxl }}>
      <Txt variant="display" accessibilityRole="header">
        {p.title}
      </Txt>

      <View style={{ borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.hero }}>
        <View accessible style={{ padding: spacing.lg, paddingBottom: 64, gap: spacing.xxs }}>
          <Contours />
          <Txt variant="bigNumber" numberOfLines={1} adjustsFontSizeToFit tone="onHero" style={{ fontSize: 64, lineHeight: 72, letterSpacing: -2 }}>
            {d.daysFree}
          </Txt>
          <Txt variant="heading" tone="onHero">{p.days.label}</Txt>
          {d.daysFree === 0 ? <Txt variant="callout" tone="onHero">{p.days.zero}</Txt> : null}
          {d.hasSlipped ? <Txt variant="callout" tone="onHero">{fill(p.days.total, { 'total free days': d.totalFreeDays })}</Txt> : null}
        </View>
        <View style={{ padding: spacing.md, gap: spacing.md, backgroundColor: c.surface }}>
          <View style={{ flexDirection: Math.min(width, 640) / fontScale < 370 ? 'column' : 'row', gap: spacing.md }}>
            <View accessible style={{ flexGrow: 1, flexShrink: 1, gap: spacing.xxs }}>
              <Txt variant="heading" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>
                {fill(p.money.value, { 'money saved': d.savedText })}
              </Txt>
              <Txt variant="callout" tone="soft">{p.money.label}</Txt>
            </View>
            <View style={{ backgroundColor: c.border, minWidth: 1, minHeight: 1 }} />
            <View accessible style={{ flexGrow: 1, flexShrink: 1, gap: spacing.xxs }}>
              <Txt variant="heading" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>
                {fill(p.uses.value, { 'cigarettes not smoked': d.usesNotTaken })}
              </Txt>
              <Txt variant="callout" tone="soft">{vapeOnly ? p.uses.labelVapeOnly : p.uses.label}</Txt>
            </View>
          </View>
          <Txt variant="caption" tone="soft">
            {fill(p.uses.helper, { 'uses per day': upd })}
          </Txt>
        </View>
      </View>

      <Card tone="win" style={{ gap: spacing.sm, padding: spacing.lg }}>
        {goal.kind === 'progress' || goal.kind === 'reached' ? (
          <>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
              {goal.kind === 'progress' ? fill(p.goal.withPrice, { goal: s.goal?.text, percent: goal.percent }) : fill(p.goal.reached, { goal: s.goal?.text })}
            </Txt>
            <ProgressBar value={goal.kind === 'progress' ? goal.percent / 100 : 1} label={s.goal?.text} height={12} />
            {goal.kind === 'reached' ? <Button size="md" title={p.goal.reachedButton} variant="secondary" onPress={() => router.push('/goal')} /> : null}
          </>
        ) : (
          <>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
              {goal.kind === 'noPrice' ? fill(p.goal.noPrice, { goal: s.goal?.text }) : p.goal.none}
            </Txt>
            <Button size="md" title={goal.kind === 'noPrice' ? p.goal.noPriceButton : p.goal.noneButton} variant="secondary" onPress={() => router.push('/goal')} />
          </>
        )}
      </Card>

      <PressableScale
        scaleTo={0.99}
        onPress={() => router.push('/timeline')}
        accessibilityRole="button"
        accessibilityLabel={[p.healing.title, ...nextWinLines, p.healing.button].filter(Boolean).join('. ')}
        style={{ borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.surface, boxShadow: shadows.raised }}
      >
        <Art name="today" />
        <View style={{ padding: spacing.lg, gap: spacing.sm }}>
          <Txt variant="heading">{p.healing.title}</Txt>
          {d.nextWin ? (
            <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
              <Icon name={TIMELINE_ICONS[d.nextWin.win.icon] ?? 'heart'} color={c.primary} />
              <View style={{ flex: 1 }}>
                {nextWinLines.map((line) => (
                  <Txt key={line} variant="callout" tone="soft">
                    {line}
                  </Txt>
                ))}
              </View>
            </View>
          ) : null}
          <Txt variant="label" tone="primary">
            {p.healing.button}
          </Txt>
        </View>
      </PressableScale>

      <PressableScale
        scaleTo={0.99}
        onPress={() => router.push('/badges')}
        accessibilityRole="button"
        style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: c.surface, boxShadow: shadows.card }}
      >
        <BadgeArt earned={d.earned.size > 0} size={48} />
        <View style={{ flex: 1 }}>
          <Txt variant="bodyStrong">{generated.badgesScreen.title}</Txt>
          <Txt variant="caption" tone="soft">
            {fill(app.profile.rows.badges.line, { earned: d.earned.size })}
          </Txt>
        </View>
        <Icon name="chevronRight" color={c.textMuted} />
      </PressableScale>
    </Screen>
  );
}
