import { type Details } from '@/catalog';

const DURATION: string = 'How long it is, in seconds.';
const IS_PLAYING: string = 'Whether it plays now. Decides if the button shows pause or play.';
const ON_PLAYING: string = 'Gets true to play and false to pause.';
const ON_SEEK: string = 'Gets the second to go to, once the finger is lifted from the bar.';
const NO_SOUND: string =
  'It plays nothing itself. Connect it to a package such as `expo-audio` and pass on the position.';

const details: Readonly<Record<string, Details>> = {
  AudioPlayer: {
    notes: [
      NO_SOUND,
      'The arrow keys and the gestures of screen readers move the seek bar too.',
      'The button at the end goes 15 seconds forward.',
    ],
    related: ['MiniPlayer', 'Lyrics', 'Episode'],
    props: {
      artist: 'The line below the title.',
      isFavorite: 'Fills the heart.',
      onPrevious: 'Runs when the button at the start is pressed.',
      duration: DURATION,
      isPlaying: IS_PLAYING,
      onPlayingChange: ON_PLAYING,
      onSeek: ON_SEEK,
    },
  },
  MiniPlayer: {
    notes: [
      NO_SOUND,
      'The thin line below shows how far it is. To seek, people open the large player.',
    ],
    related: ['AudioPlayer', 'TabBar'],
    props: {
      artist: 'The line below the title.',
      duration: DURATION,
      isPlaying: IS_PLAYING,
      onPlayingChange: ON_PLAYING,
    },
  },
  VideoControls: {
    notes: [
      'Put the view of your video package between the tags, and turn off the controls it brings along.',
      'A press on the picture plays or pauses.',
      '`caption` is the line that is spoken now, so change it as the film goes on.',
    ],
    related: ['AudioPlayer', 'BeforeAfter'],
    props: {
      hasCaptions: 'Whether `caption` shows.',
      onFullScreen: 'Runs when the button for full screen is pressed.',
      isPlaying: IS_PLAYING,
      onPlayingChange: ON_PLAYING,
      duration: DURATION,
      onSeek: ON_SEEK,
    },
  },
  VoiceNote: {
    notes: [
      NO_SOUND,
      'Drag over the waveform to seek.',
      'Before it starts, the time shows how long the recording is.',
    ],
    related: ['VoiceField', 'Message', 'AudioPlayer'],
    props: {
      onSpeedChange: 'Shows a button for the speed. Gets the next one of 1, 1.5 and 2.',
      onSeek: ON_SEEK,
      duration: DURATION,
      isPlaying: IS_PLAYING,
      onPlayingChange: ON_PLAYING,
    },
  },
  Lyrics: {
    notes: [
      'The current line is larger, and the others are muted.',
      'It does not scroll. In a long song, scroll your page as `position` changes.',
      'Two lines cannot have the same `start`.',
    ],
    related: ['AudioPlayer', 'Episode'],
    props: { onSeek: 'Gets the start of the line that was pressed.' },
  },
  Episode: {
    notes: [
      'The bar has one part for each chapter, as long as the chapter is.',
      'It has no play button. Put an `AudioPlayer` or a `MiniPlayer` on the page as well.',
    ],
    related: ['AudioPlayer', 'MiniPlayer', 'Timeline'],
    props: {
      chapters: 'The chapters in the order they are played.',
      onSeek: 'Gets the start of the chapter that was pressed.',
      duration: DURATION,
    },
  },
  Album: {
    notes: [
      'When there are more than five photos, the last one is darker and shows how many are left.',
      'A picture can be any view. Give an image `flex: 1` or `StyleSheet.absoluteFill` to fill its box.',
    ],
    related: ['PhotoGrid', 'TaggedPhoto', 'LightImage'],
    props: { onPressPhoto: 'Gets the id of the photo that was pressed.' },
  },
  TaggedPhoto: {
    notes: [
      'The note of the open tag shows below the photo, so it does not cover it.',
      'Points stay at the same place of the photo in right-to-left languages.',
    ],
    related: ['Album', 'BeforeAfter'],
    props: {
      tags: 'The points on the photo. They are numbered in this order.',
      onChange: 'Gets the id of the tag that was pressed.',
    },
  },
  BeforeAfter: {
    notes: [
      'Take both photos from the same spot and cut them to the same size.',
      'Before is always on the left, in right-to-left languages too.',
      'The arrow keys move the handle by five percent.',
    ],
    related: ['Album', 'TaggedPhoto', 'Slider'],
    props: {
      after: 'The other picture, on the right.',
    },
  },
  LightImage: {
    notes: [
      'When the photo does not load, a press tries it again.',
      'Set `waits` from what you know about the connection, or from a setting in your app.',
      'It is at least 116 high. Set another height with `style`.',
    ],
    related: ['Album', 'PhotoGrid', 'OfflineBar'],
    props: {
      source: 'The address of the photo, as for `Image` from React Native.',
      style: 'Styles for the box around the photo, such as its height.',
    },
  },
  ScanFrame: {
    notes: [
      'It reads no codes. Pass the view of a package such as `expo-camera`, which does.',
      'The corners are a guide for people. The camera may read codes outside of them too.',
    ],
    related: ['PermissionPrompt', 'PermissionBlocked'],
    props: { torch: 'Whether the light is on.' },
  },
};

export { details };
