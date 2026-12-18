import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Bullets } from '@/components/copy-text';
import { Card } from '@/components/card';
import { Choice, Field, Reply, Tick } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { pending } from '@/content/app-strings';
import { support } from '@/content';
import { GROUP_TYPES } from '@/logic/community';
import { fill } from '@/logic/copy';
import { actions } from '@/store/actions';
import { useApp } from '@/store';
import { spacing } from '@/theme';

// Match the approved groupTypes order. Never send a private group choice to the general invite.
const invites = [
  env.whatsappInviteUrl,
  process.env.EXPO_PUBLIC_WHATSAPP_WOMEN_INVITE_URL?.trim(),
  process.env.EXPO_PUBLIC_WHATSAPP_MEN_INVITE_URL?.trim(),
];

/**
 * Join a group. The WhatsApp invite link (EXPO_PUBLIC_WHATSAPP_INVITE_URL) opens
 * only after the consent tick. Nothing about the user is sent anywhere.
 */
export default function JoinGroup() {
  const W = support.whatsapp;
  const [agreed, setAgreed] = useState(false);
  const [type, setType] = useState(() => invites.findIndex(Boolean));
  const invite = invites[type];
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const [failed, setFailed] = useState(false);
  const [opening, setOpening] = useState(false);
  const join = async () => {
    if (!agreed || opening || !invite) return;
    setOpening(true);
    try {
      await WebBrowser.openBrowserAsync(invite);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setOpening(false);
    }
  };
  return (
    <Screen topBar={<TopBar />}>
      <Title>{W.title}</Title>
      {W.body.map((p) => (
        <Txt key={p} variant="bodyLarge">
          {p}
        </Txt>
      ))}
      <Card tone="tint" style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{W.knowIntro}</Txt>
        <Bullets items={W.know} />
      </Card>
      <Txt variant="callout">{W.private}</Txt>
      {invite ? (
        <>
          <Txt variant="heading" accessibilityRole="header">{W.choose}</Txt>
          <View accessibilityRole="radiogroup" accessibilityLabel={W.groupType} style={{ gap: spacing.xs }}>
            {W.groupTypes.map((t, i) => invites[i] ? (
              <Choice key={t} label={t} selected={type === i} onPress={() => {
                if (i !== type) {
                  setType(i);
                  setAgreed(false);
                  setFailed(false);
                }
              }} />
            ) : null)}
          </View>
          <Card>
            <Tick label={W.tick} checked={agreed} onChange={setAgreed} />
            <Button title={failed ? pending.video.retry : W.buttons.join} disabled={!agreed} loading={opening} onPress={() => void join()} />
          </Card>
        </>
      ) : (
        <RequestCard />
      )}
      <Button title={W.buttons.inApp} variant="secondary" onPress={() => router.replace('/groups/rules')} />
      <Button title={W.buttons.notNow} variant="ghost" onPress={back} />
    </Screen>
  );
}

/**
 * No invite link yet: ask to be added. The request is saved on the phone only
 * (state.communityRequest) for the team's CRM later. Nothing is sent.
 */
function RequestCard() {
  const R = support.whatsappRequest;
  const W = support.whatsapp;
  const saved = useApp((s) => s.communityRequest);
  const firstName = useApp((s) => s.firstName);
  const [name, setName] = useState(firstName ?? '');
  const [phone, setPhone] = useState('');
  const [group, setGroup] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState(false);
  const [removed, setRemoved] = useState(false);
  if (saved) {
    const date = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'long', year: 'numeric' }).format(saved.requestedAt);
    return (
      <Card tone="tint" style={{ gap: spacing.sm }}>
        <Txt variant="heading" accessibilityRole="header">{R.savedTitle}</Txt>
        <Txt variant="body">{R.savedBody}</Txt>
        <Txt variant="callout" tone="soft">{fill(R.savedLine, { date })}</Txt>
        <Button title={R.remove} variant="secondary" onPress={() => { actions.removeCommunityRequest(); setRemoved(true); setAgreed(false); }} />
      </Card>
    );
  }
  const submit = () => {
    const ok = actions.requestCommunity({ name, phone, groupType: GROUP_TYPES[group] });
    setError(!ok);
    if (ok) setRemoved(false);
  };
  return (
    <Card style={{ gap: spacing.sm }}>
      {removed ? <Reply text={R.removed} /> : null}
      <Txt variant="heading" accessibilityRole="header">{R.title}</Txt>
      <Txt variant="body">{R.body}</Txt>
      <Field label={R.nameLabel} value={name} onChangeText={setName} autoComplete="given-name" textContentType="givenName" maxLength={40} />
      <Field
        label={R.numberLabel}
        helper={R.numberHelper}
        note={error ? R.numberError : null}
        value={phone}
        onChangeText={(t) => { setPhone(t); setError(false); }}
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="telephoneNumber"
        maxLength={24}
      />
      <View accessibilityRole="radiogroup" accessibilityLabel={W.groupType} style={{ gap: spacing.xs }}>
        {W.groupTypes.map((t, i) => (
          <Choice key={t} label={t} selected={group === i} onPress={() => setGroup(i)} />
        ))}
      </View>
      <Tick label={R.tick} checked={agreed} onChange={setAgreed} />
      <Button title={R.button} disabled={!agreed || !name.trim() || !phone.trim()} onPress={submit} />
    </Card>
  );
}
