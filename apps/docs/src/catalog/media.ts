import { type CatalogGroup } from './types';

const media: CatalogGroup = {
  slug: 'media',
  title: 'Media',
  icon: 'play',
  summary: 'Players for music, video and voice, photo albums and camera frames.',
  entries: {
    AudioPlayer: {
      summary: 'A large music player with a cover, a seek bar and a button for favorites.',
      keywords: 'music player audio song track seek',
    },
    MiniPlayer: {
      summary:
        'A small player above the tab bar that shows what is playing and opens the large one.',
      keywords: 'now playing bar music audio compact player',
    },
    VideoControls: {
      summary: 'Play, seek, captions and full screen for a video from any video package.',
      keywords: 'video player subtitles captions fullscreen seek',
    },
    VoiceNote: {
      summary: 'A voice message in a chat, with a waveform to seek in and a button for the speed.',
      keywords: 'voice message audio waveform recording playback speed',
    },
    Lyrics: {
      summary: 'Song lyrics that follow the music. Press a line to go to that part of the song.',
      keywords: 'synced lyrics karaoke song text transcript',
    },
    Episode: {
      summary: 'A podcast episode with its chapters, and how much of each was played.',
      keywords: 'podcast chapters audio audiobook progress',
    },
    Album: {
      summary: 'The first five photos of an album in a grid, and how many more there are.',
      keywords: 'photo album gallery collage images preview',
    },
    TaggedPhoto: {
      summary: 'Numbered points on a photo that open a note, such as the products in a room.',
      keywords: 'image hotspots annotations tags shop look',
    },
    BeforeAfter: {
      summary: 'Compares two photos with a handle to drag between before and after.',
      keywords: 'image comparison slider compare photos drag',
    },
    LightImage: {
      summary: 'Shows the size of a photo and loads it after a press, to save mobile data.',
      keywords: 'lazy image data saver low bandwidth photo',
    },
    ScanFrame: {
      summary: 'Corners over a camera view for barcodes and QR codes, with a button for the light.',
      keywords: 'barcode scanner qr code camera torch',
    },
  },
};

export { media };
