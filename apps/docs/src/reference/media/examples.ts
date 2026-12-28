import { type FC } from 'react';

import { AlbumExample } from './AlbumExample';
import { AudioPlayerExample } from './AudioPlayerExample';
import { BeforeAfterExample } from './BeforeAfterExample';
import { EpisodeExample } from './EpisodeExample';
import { LightImageExample } from './LightImageExample';
import { LyricsExample } from './LyricsExample';
import { MiniPlayerExample } from './MiniPlayerExample';
import { ScanFrameExample } from './ScanFrameExample';
import { TaggedPhotoExample } from './TaggedPhotoExample';
import { VideoControlsExample } from './VideoControlsExample';
import { VoiceNoteExample } from './VoiceNoteExample';

const examples: Readonly<Record<string, FC>> = {
  AudioPlayer: AudioPlayerExample,
  MiniPlayer: MiniPlayerExample,
  VideoControls: VideoControlsExample,
  VoiceNote: VoiceNoteExample,
  Lyrics: LyricsExample,
  Episode: EpisodeExample,
  Album: AlbumExample,
  TaggedPhoto: TaggedPhotoExample,
  BeforeAfter: BeforeAfterExample,
  LightImage: LightImageExample,
  ScanFrame: ScanFrameExample,
};

export { examples };
