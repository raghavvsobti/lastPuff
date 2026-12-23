import { useEvent, useEventListener } from 'expo';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { Image } from 'expo-image';
import { useNetworkState } from 'expo-network';
import { useFocusEffect } from 'expo-router';
import { useVideoPlayer, VideoView, type VideoPlayer } from 'expo-video';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, AppState, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { VIDEO_FILES, videoSource } from '@/config/videos';
import { generated, days } from '@/content';
import { pending } from '@/content/app-strings';
import type { VideoId, VideoScene } from '@/content/generated-modules';
import { fill, stripPauses, stripSources, type Vars } from '@/logic/copy';
import { shadows, spacing, useColors, useTypography } from '@/theme';

import { Button } from './button';
import { Icon } from './icon';
import { Title, Txt } from './text';

interface Props {
  id: VideoId;
  vars: Vars;
  onDone: () => void;
  ownRecordingUri?: string;
  hideDone?: boolean;
}

function chapters(scenes: VideoScene[], vars: Vars) {
  let elapsed = 0;
  return scenes.map(({ seconds, onScreen, voice }) => {
    const start = elapsed;
    elapsed += seconds;
    // Filter unresolved placeholders before substitution so user-entered brackets survive.
    const lines = onScreen.split(' / ')
      .filter((line) => line !== '(none)' && [...line.matchAll(/\[([^\]]+)\]/g)].every(([, key]) => vars[key]))
      .map((line) => fill(line, vars));
    return {
      start, end: elapsed, lines, personal: onScreen.includes('['),
      isNoLine: onScreen.includes('[my no line]'),
      narration: stripSources(stripPauses(voice)),
      timestamp: `${Math.floor(start / 60)}:${String(start % 60).padStart(2, '0')}`,
    };
  });
}

type Chapters = ReturnType<typeof chapters>;

function setMuted(player: VideoPlayer, muted: boolean) {
  player.muted = muted;
}

// Only allocate a second native player for the personalised version of 7.5.
function Recording({ uri, player, offset }: { uri: string; player: VideoPlayer; offset: number | null }) {
  const voice = useAudioPlayer(uri);
  const { isLoaded, duration } = useAudioPlayerStatus(voice);
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const [failed, setFailed] = useState(false);
  const active = isLoaded && !failed && offset !== null && offset < duration;

  useEffect(() => {
    setMuted(player, active);
  }, [active, player]);

  useEffect(() => {
    if (!active || offset === null || !isPlaying || offset >= duration) {
      if (voice.playing) voice.pause();
      return;
    }
    // Follow scrubbing, without restarting a short recording at every time update.
    if (Math.abs(voice.currentTime - offset) > 0.8) {
      void voice.seekTo(offset).catch(() => setFailed(true));
    }
    if (!voice.playing) voice.play();
  }, [active, isPlaying, voice, offset, duration]);
  return null;
}

type PlayerProps = Omit<Props, 'vars' | 'onDone'> & {
  source: string | number;
  offline: boolean;
  timeline: Chapters;
  onFailure: () => void;
  onScene: (index: number) => void;
};

// The film shows a blank sheet of lined paper (soft_bg in scripts/video/scenes.py). These boxes match it, so the
// user's words sit on the paper. The paper is part of the film, so its ink is the same in every theme.
const PAPER_INK = '#1F3248';
const note = StyleSheet.create({
  sheet: {
    position: 'absolute', left: '19%', right: '8%', top: '25.5%', height: '41%',
    justifyContent: 'center', transform: [{ rotate: '-0.9deg' }],
  },
  // A paper strip where the film's title strips sit, above the pictures.
  strip: {
    position: 'absolute', left: '6%', right: '6%', top: '3%', minHeight: '11%',
    justifyContent: 'center', paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, backgroundColor: '#FBF5E6', borderRadius: 2,
    boxShadow: '0px 2px 5px rgba(23, 24, 36, 0.35)', transform: [{ rotate: '-0.7deg' }],
  },
});

/** Longer words get smaller text, so nothing the user wrote is cut off. */
function noteSize(line: string, isNoLine: boolean) {
  if (isNoLine) return line.length > 44 ? 'caption' : 'label';
  if (line.length > 60) return 'label';
  return line.length > 18 ? 'heading' : 'title';
}

function Cinema({ id, source, offline, timeline, ownRecordingUri, onFailure, onScene }: PlayerProps) {
  const { radius } = useTypography();
  const c = useColors();
  const { height } = useWindowDimensions();
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const player = useVideoPlayer(source, (p) => {
    p.timeUpdateEventInterval = 0.5;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  useEventListener(player, 'timeUpdate', ({ currentTime }) => setTime(currentTime));
  useEventListener(player, 'playingChange', ({ isPlaying }) => {
    if (isPlaying) setStarted(true);
  });
  const loading = status === 'loading' || status === 'idle';

  useEffect(() => {
    if (status === 'error' || (loading && offline)) {
      onFailure();
      return;
    }
    if (!loading) return;
    const timeout = setTimeout(onFailure, 15000);
    return () => clearTimeout(timeout);
  }, [status, loading, offline, onFailure]);

  useFocusEffect(useCallback(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') player.pause();
    });
    return () => {
      subscription.remove();
      player.pause();
    };
  }, [player]));

  const index = timeline.findIndex((s) => time >= s.start && time < s.end);
  useEffect(() => onScene(index), [index, onScene]);
  const scene = timeline[index];
  const line = scene?.personal
    ? scene.lines[Math.floor((time - scene.start) * scene.lines.length / (scene.end - scene.start))]
    : null;

  return (
    <View style={{ backgroundColor: c.hero, borderRadius: radius.xl, boxShadow: shadows.raised, overflow: 'hidden' }}>
      <View style={{ alignSelf: 'center', aspectRatio: 9 / 16, width: '100%', maxWidth: Math.max(220, Math.min(380, height * 0.35)) }}>
        <VideoView
          player={player}
          style={{ width: '100%', height: '100%' }}
          nativeControls
          // The native fullscreen player cannot display our personalised overlays.
          fullscreenOptions={{ enable: !timeline.some((s) => s.personal && s.lines.length > 0) }}
          surfaceType="textureView"
          contentFit="contain"
          allowsPictureInPicture={false}
          accessibilityLabel={generated.videoCopies[id].title}
        />
        {loading ? (
          <View pointerEvents="none" style={[StyleSheet.absoluteFill, { justifyContent: 'center', alignItems: 'center' }]}>
            <Image source={VIDEO_FILES[id].poster} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
            <ActivityIndicator size="large" color={c.onHero} style={{ backgroundColor: c.hero, borderRadius: radius.full, padding: spacing.md }} />
          </View>
        ) : !started && time === 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={generated.videoCopies[id].title}
            onPress={() => {
              try {
                player.play();
                setStarted(true);
              } catch {
                onFailure();
              }
            }}
            style={[StyleSheet.absoluteFill, { justifyContent: 'center', alignItems: 'center' }]}
          >
            <Image source={VIDEO_FILES[id].poster} style={StyleSheet.absoluteFill} contentFit="contain" accessible={false} />
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: c.hero, borderWidth: 2, borderColor: c.onHero, justifyContent: 'center', alignItems: 'center' }}>
              <Icon name="play" size={28} color={c.onHero} />
            </View>
          </Pressable>
        ) : line ? (
          <View pointerEvents="none" style={scene.isNoLine ? note.strip : note.sheet}>
            <Txt variant={noteSize(line, scene.isNoLine)} numberOfLines={scene.isNoLine ? 3 : 8}
              adjustsFontSizeToFit minimumFontScale={0.6} style={{ textAlign: 'center', color: PAPER_INK }}>
              {line}
            </Txt>
          </View>
        ) : null}
        {ownRecordingUri && timeline.length >= 8 ? (
          <Recording uri={ownRecordingUri} player={player} offset={index >= 1 && index <= 7 ? time - timeline[1].start : null} />
        ) : null}
      </View>
      <View style={{ flexDirection: 'row', gap: spacing.xxs, padding: spacing.sm }} accessible={false}>
        {timeline.map(({ start, end }, i) => (
          <View key={start} style={{ flex: end - start, height: 3, borderRadius: radius.full, backgroundColor: c.onHero, opacity: i === index ? 1 : 0.25 }} />
        ))}
      </View>
    </View>
  );
}

function Transcript({ timeline, index, unavailable }: { timeline: Chapters; index: number; unavailable: boolean }) {
  const { radius } = useTypography();
  const c = useColors();
  const [open, setOpen] = useState(false);
  const expanded = open || unavailable;
  return (
    <View style={{ borderRadius: radius.lg, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, overflow: 'hidden' }}>
      <Pressable
        onPress={() => setOpen((v) => !v)}
        disabled={unavailable}
        accessibilityRole={unavailable ? 'header' : 'button'}
        accessibilityState={{ expanded }}
        style={({ pressed }) => ({
          flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.sm,
          backgroundColor: pressed ? c.surfaceSunk : c.surface,
        })}
      >
        <Txt variant="label" tone="primary" style={{ flex: 1 }}>{pending.video.transcript}</Txt>
        {!unavailable ? (
          <View style={{ transform: [{ rotate: expanded ? '-90deg' : '90deg' }] }}>
            <Icon name="chevronRight" size={18} color={c.primary} />
          </View>
        ) : null}
      </Pressable>
      {expanded ? timeline.map(({ start, lines, narration, timestamp }, i) => (
        <View key={start} style={{
          borderTopWidth: 1, borderColor: c.border, padding: spacing.md, gap: spacing.xs,
          backgroundColor: i === index ? c.primaryTint : c.surface,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            {i === index ? <Icon name="play" size={14} color={c.primary} /> : null}
            <Txt variant="caption" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>{timestamp}</Txt>
          </View>
          {lines.length ? <Txt variant="bodyStrong">{lines.join(' / ')}</Txt> : null}
          <Txt tone="soft" selectable>{narration}</Txt>
        </View>
      )) : null}
    </View>
  );
}

// Keep a bundled session local even if connectivity returns mid-lesson.
function LessonFilm({ id, vars, ownRecordingUri, onDone, hideDone }: Props) {
  const { radius } = useTypography();
  const c = useColors();
  const copy = generated.videoCopies[id];
  const timeline = useMemo(() => chapters(copy.scenes, vars), [copy.scenes, vars]);
  const net = useNetworkState();
  const offline = net.isInternetReachable === false || net.isConnected === false;
  const [mode, setMode] = useState<'remote' | 'local' | 'failed'>(() =>
    !offline && typeof videoSource(id) === 'string' ? 'remote' : 'local',
  );
  const source = mode === 'remote' ? videoSource(id) : VIDEO_FILES[id].bundled;
  const [index, setIndex] = useState(-1);
  const onFailure = useCallback(() => {
    setMode(mode === 'remote' ? 'local' : 'failed');
    setIndex(-1);
  }, [mode]);

  return (
    <View style={{ gap: spacing.md }}>
      <View style={{ gap: spacing.xs }}>
        <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: spacing.xs, backgroundColor: c.primaryTint, borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs }}>
          <Icon name="clock" size={15} color={c.primary} />
          <Txt variant="caption" tone="primary">{copy.timeLabel}</Txt>
        </View>
        <Title>{copy.title}</Title>
      </View>
      {mode !== 'failed' ? (
        <Cinema key={mode} offline={mode === 'remote' && offline} source={source} id={id} ownRecordingUri={ownRecordingUri}
          timeline={timeline} onFailure={onFailure} onScene={setIndex} />
      ) : (
        <View style={{ backgroundColor: c.hero, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.md, alignItems: 'center' }}>
          <Image source={VIDEO_FILES[id].poster} style={{ width: 90, aspectRatio: 9 / 16, borderRadius: radius.sm }} accessible={false} />
          <Button title={pending.video.retry} variant="secondary" onPress={() => setMode('local')} />
        </View>
      )}
      <Transcript timeline={timeline} index={index} unavailable={mode === 'failed'} />
      {!hideDone ? <Button title={copy.button ?? days.VIDEO_DONE} onPress={onDone} /> : null}
    </View>
  );
}

export function VideoExercise(props: Props) {
  return <LessonFilm key={props.id} {...props} />;
}
