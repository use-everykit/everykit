import { useEffect, useState, type FC } from 'react';

import {
  Album,
  AudioPlayer,
  BeforeAfter,
  Episode,
  Lyrics,
  MiniPlayer,
  TaggedPhoto,
  useToast,
  VideoControls,
  VoiceNote,
  type Playback,
} from '@everykit/ui';

import { Page, Scene, Section, Town } from '@/components';
import { homeText, mediaText, useText } from '@/i18n';

const CHAPTERS = [
  { id: 'complaint', start: 0 },
  { id: 'waiting', start: 510 },
  { id: 'trick', start: 1290 },
  { id: 'elsewhere', start: 1980 },
] as const;

const LEVELS: readonly number[] = [
  0.6, 0.7, 0.8, 0.8, 1, 0.5, 0.6, 0.35, 0.2, 0.15, 0.2, 0.3, 0.2, 0.9, 0.5, 0.45, 0.55, 0.95, 0.45,
  0.5, 0.3, 0.5, 0.45, 0.6, 0.75, 1,
];

const LUNCH = [
  { id: 'tart', x: 0.35, y: 0.39 },
  { id: 'coffee', x: 0.72, y: 0.29 },
  { id: 'bread', x: 0.68, y: 0.78 },
] as const;

const ALBUM = [
  { id: 'tent', picture: <Scene name="peaks" /> },
  { id: 'wood', picture: <Scene name="wood" /> },
  { id: 'boat', picture: <Scene name="coast" /> },
  { id: 'town', picture: <Town /> },
  { id: 'lunch', picture: <Scene name="table" /> },
] as const;

/** Stands in for a real player. */
const usePretendPlayback = (duration: number, start: number, speed: number = 1): Playback => {
  const [position, setPosition] = useState<number>(start);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(
      () => setPosition((before) => Math.min(duration, before + speed / 4)),
      250,
    );
    return (): void => clearInterval(timer);
  }, [duration, isPlaying, speed]);

  return { position, duration, isPlaying, onPlayingChange: setIsPlaying, onSeek: setPosition };
};

const MediaScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(mediaText);
  const showToast = useToast();
  const song = usePretendPlayback(214, 71);
  const episode = usePretendPlayback(2460, 905);
  const video = usePretendPlayback(95, 38);
  const [speed, setSpeed] = useState<number>(1);
  const note = usePretendPlayback(15, 0, speed);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [hasCaptions, setHasCaptions] = useState<boolean>(true);
  const [tag, setTag] = useState<string>('tart');
  const photos = ALBUM.map((photo) => ({ ...photo, label: text.album.photos[photo.id] }));

  return (
    <Page title={pages.media}>
      <Section title={text.player}>
        <AudioPlayer
          {...song}
          picture={<Scene name="wood" />}
          title={text.song.title}
          artist={text.song.artist}
          isFavorite={isFavorite}
          onFavoriteChange={setIsFavorite}
          onPrevious={() => song.onSeek(0)}
        />
      </Section>
      <Section title={text.mini.title}>
        <MiniPlayer
          position={song.position}
          duration={song.duration}
          isPlaying={song.isPlaying}
          onPlayingChange={song.onPlayingChange}
          picture={<Scene name="wood" />}
          title={text.song.title}
          artist={text.song.artist}
          onOpen={() => showToast(text.mini.opens)}
        />
      </Section>
      <Section title={text.lyrics}>
        <Lyrics lines={text.song.lyrics} position={song.position} onSeek={song.onSeek} />
      </Section>
      <Section title={text.voice}>
        <VoiceNote {...note} levels={LEVELS} speed={speed} onSpeedChange={setSpeed} />
      </Section>
      <Section title={text.episode.section}>
        <Episode
          title={text.episode.title}
          detail={text.episode.detail}
          chapters={CHAPTERS.map((chapter) => ({
            ...chapter,
            title: text.episode.chapters[chapter.id],
          }))}
          position={episode.position}
          duration={episode.duration}
          onSeek={episode.onSeek}
        />
      </Section>
      <Section title={text.video.title}>
        <VideoControls
          {...video}
          caption={text.video.caption}
          hasCaptions={hasCaptions}
          onCaptionsChange={setHasCaptions}
          onFullScreen={() => showToast(text.video.fills)}
        >
          <Scene name="coast" />
        </VideoControls>
      </Section>
      <Section title={text.beforeAfter}>
        <BeforeAfter before={<Scene name="bare" />} after={<Scene name="done" />} />
      </Section>
      <Section title={text.lunch.title}>
        <TaggedPhoto
          label={text.lunch.label}
          picture={<Scene name="table" />}
          tags={LUNCH.map((item) => ({ ...item, ...text.lunch[item.id] }))}
          value={tag}
          onChange={setTag}
        />
      </Section>
      <Section title={text.album.section}>
        <Album
          title={text.album.title}
          photos={photos}
          count={24}
          onPressPhoto={(id) => showToast(photos.find((photo) => photo.id === id)?.label ?? id)}
        />
      </Section>
    </Page>
  );
};

export { MediaScreen as default };
