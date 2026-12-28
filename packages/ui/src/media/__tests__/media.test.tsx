import { fireEvent, render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Album } from '../Album';
import { AudioPlayer } from '../AudioPlayer';
import { Episode } from '../Episode';
import { formatSeconds, indexAt } from '../playback';
import { TaggedPhoto } from '../TaggedPhoto';
import { VoiceNote } from '../VoiceNote';

describe('formatSeconds', () => {
  it.each([
    [0, '0:00'],
    [65.9, '1:05'],
    [3599, '59:59'],
    [3725, '1:02:05'],
    [-1, '0:00'],
  ])('writes %d as %s', (seconds, text) => {
    expect(formatSeconds(seconds, 'en')).toBe(text);
  });

  it('uses the digits of the locale', () => {
    expect(formatSeconds(65, 'ar-u-nu-arab')).toBe('١:٠٥');
  });
});

describe('indexAt', () => {
  it('finds the part that is playing', () => {
    expect(indexAt([10, 20, 30], 5)).toBe(-1);
    expect(indexAt([10, 20, 30], 20)).toBe(1);
    expect(indexAt([10, 20, 30], 500)).toBe(2);
  });
});

describe('AudioPlayer', () => {
  it('asks for what is pressed, and does not run past the end', async () => {
    const onPlayingChange = jest.fn<void, [boolean]>();
    const onSeek = jest.fn<void, [number]>();
    await render(
      <AudioPlayer
        picture={<View />}
        title="Low tide"
        artist="Tove Lindqvist"
        position={205}
        duration={214}
        isPlaying={false}
        onPlayingChange={onPlayingChange}
        onSeek={onSeek}
        onPrevious={jest.fn<void, []>()}
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Play' }));
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    await fireEvent.press(screen.getByRole('button', { name: 'Forward 15 seconds' }));
    expect(onSeek).toHaveBeenLastCalledWith(214);
    await fireEvent(screen.getByRole('slider', { name: 'Position' }), 'accessibilityAction', {
      nativeEvent: { actionName: 'decrement' },
    });
    expect(onSeek).toHaveBeenLastCalledWith(200);
  });
});

describe('VoiceNote', () => {
  it('goes through the speeds and starts again', async () => {
    const onSpeedChange = jest.fn<void, [number]>();
    const props = {
      levels: [0.2, 1],
      position: 0,
      duration: 9,
      isPlaying: true,
      onPlayingChange: jest.fn<void, [boolean]>(),
      onSeek: jest.fn<void, [number]>(),
      onSpeedChange,
    };
    const view = await render(<VoiceNote {...props} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Speed 1' }));
    expect(onSpeedChange).toHaveBeenLastCalledWith(1.5);
    await view.rerender(<VoiceNote {...props} speed={2} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Speed 2' }));
    expect(onSpeedChange).toHaveBeenLastCalledWith(1);
  });
});

describe('Episode', () => {
  it('jumps to a chapter', async () => {
    const onSeek = jest.fn<void, [number]>();
    await render(
      <Episode
        title="Why lifts have mirrors"
        detail="Episode 41"
        position={600}
        duration={1200}
        onSeek={onSeek}
        chapters={[
          { id: 'intro', title: 'A complaint', start: 0 },
          { id: 'trick', title: 'The trick', start: 700 },
        ]}
      />,
    );
    await fireEvent.press(screen.getByText('The trick'));
    expect(onSeek).toHaveBeenCalledWith(700);
  });
});

describe('TaggedPhoto', () => {
  it('opens another tag', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <TaggedPhoto
        label="Lunch"
        picture={<View />}
        value="tart"
        onChange={onChange}
        tags={[
          { id: 'tart', x: 0.3, y: 0.3, title: 'Tart', detail: 'With plums' },
          { id: 'bread', x: 0.6, y: 0.7, title: 'Bread', detail: 'Two days old' },
        ]}
      />,
    );
    expect(screen.getByText('With plums')).toBeOnTheScreen();
    expect(screen.queryByText('Two days old')).toBeNull();
    await fireEvent.press(screen.getByRole('radio', { name: 'Bread' }));
    expect(onChange).toHaveBeenCalledWith('bread');
  });
});

describe('Album', () => {
  const photos = ['Tent', 'Wood', 'Boat', 'City', 'Lunch', 'Ferry'].map((label) => ({
    id: label,
    label,
    picture: <View />,
  }));

  it('counts the photos that do not fit', async () => {
    const view = await render(
      <Album title="August" photos={photos} count={24} onPressPhoto={jest.fn<void, [string]>()} />,
    );
    expect(screen.getByText('+19')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Ferry' })).toBeNull();
    await view.rerender(
      <Album title="August" photos={photos.slice(0, 3)} onPressPhoto={jest.fn<void, [string]>()} />,
    );
    expect(screen.queryByText(/^\+/)).toBeNull();
    expect(screen.getByText('3 photos')).toBeOnTheScreen();
  });
});
