import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { WHOLE_PHOTO, type Crop } from '../crop';
import { CropField } from '../CropField';
import { FormatBar } from '../FormatBar';
import { RichTextField } from '../RichTextField';
import { Sentence } from '../Sentence';
import { SentencePick } from '../SentencePick';
import { type TextBlock } from '../styledText';
import { useRichText } from '../useRichText';
import { VoiceField, type SpokenText } from '../VoiceField';

interface ReportProps {
  readonly onChange: (value: readonly TextBlock[]) => void;
}

const Report: FC<ReportProps> = ({ onChange }) => {
  const [value, setValue] = useState<readonly TextBlock[]>([]);
  const editor = useRichText(value, (next) => {
    setValue(next);
    onChange(next);
  });

  return (
    <>
      <RichTextField label="Match report" editor={editor} />
      <FormatBar editor={editor} items={['bold', 'bullet', 'undo', 'redo']} />
    </>
  );
};

const type = async (text: string): Promise<void> => {
  await fireEvent.changeText(screen.getByLabelText('Match report'), text);
};

const pressButton = async (name: string): Promise<void> => {
  await fireEvent.press(screen.getByRole('button', { name }));
};

describe('RichTextField', () => {
  it('makes the next letters bold, and undoes a word at a time', async () => {
    const onChange = jest.fn<void, [readonly TextBlock[]]>();
    await render(<Report onChange={onChange} />);
    await type('W');
    await type('We');
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Bold' }));
    expect(screen.getByRole('checkbox', { name: 'Bold' })).toBeChecked();
    await type('We!');
    expect(onChange).toHaveBeenLastCalledWith([
      { spans: [{ text: 'We' }, { text: '!', marks: ['bold'] }] },
    ]);

    await pressButton('Undo');
    expect(onChange).toHaveBeenLastCalledWith([]);
    await pressButton('Redo');
    expect(screen.getByLabelText('Match report')).toHaveDisplayValue('We!');
  });

  it('shows the preview only when there is a style to see', async () => {
    await render(<Report onChange={jest.fn<void, [readonly TextBlock[]]>()} />);
    await type('Boots');
    expect(screen.queryByLabelText('How it will look')).toBeNull();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'List' }));
    expect(screen.getByLabelText('How it will look')).toBeOnTheScreen();
  });
});

describe('VoiceField', () => {
  it('swaps a word that was not sure', async () => {
    const onChange = jest.fn<void, [readonly SpokenText[]]>();
    await render(
      <VoiceField
        label="Shopping"
        value={[{ text: 'Milk and' }, { text: 'flowers', others: ['flour', 'floor'] }]}
        onChange={onChange}
        isListening={false}
        onListeningChange={jest.fn<void, [boolean]>()}
        levels={[]}
        seconds={3}
      />,
    );
    await pressButton('flowers, not sure, press for another word');
    expect(onChange).toHaveBeenCalledWith([
      { text: 'Milk and' },
      { text: 'flour', others: ['floor', 'flowers'] },
    ]);
  });
});

describe('Sentence', () => {
  it('changes one part of the sentence', async () => {
    const onChange = jest.fn<void, ['work' | 'all']>();
    await render(
      <Sentence label="Alarm">
        Wake me on{' '}
        <SentencePick
          label="Days"
          options={[
            { value: 'work', label: 'weekdays' },
            { value: 'all', label: 'every day' },
          ]}
          value="work"
          onChange={onChange}
        />
        .
      </Sentence>,
    );
    expect(screen.getByLabelText('Wake me on')).toBeOnTheScreen();
    await pressButton('Days, weekdays');
    await fireEvent.press(screen.getByRole('radio', { name: 'every day' }));
    expect(onChange).toHaveBeenCalledWith('all');
  });
});

describe('CropField', () => {
  const touch = (pageX: number, pageY: number): { pageX: number; pageY: number } => ({
    pageX,
    pageY,
  });

  it('moves with one finger and zooms with two', async () => {
    const onChange = jest.fn<void, [Crop]>();
    const Photo: FC = () => {
      const [crop, setCrop] = useState<Crop>(WHOLE_PHOTO);
      return (
        <CropField
          label="House"
          picture={null}
          size={{ width: 3000, height: 1000 }}
          value={crop}
          onChange={(next) => {
            setCrop(next);
            onChange(next);
          }}
        />
      );
    };
    await render(<Photo />);
    const stage = screen.getByLabelText('House');
    await fireEvent(stage, 'layout', { nativeEvent: { layout: { width: 340 } } });
    const send = async (
      name: string,
      touches: readonly ReturnType<typeof touch>[],
    ): Promise<void> => {
      await fireEvent(stage, name, { nativeEvent: { ...touches[0], touches } });
    };

    // The frame is 250 high, so the photo is 750 wide on the screen.
    await send('responderGrant', [touch(100, 100)]);
    await send('responderMove', [touch(25, 100)]);
    expect(onChange).toHaveBeenLastCalledWith({ x: 0.6, y: 0.5, zoom: 1 });

    await send('responderMove', [touch(100, 100), touch(200, 100)]);
    await send('responderMove', [touch(50, 100), touch(250, 100)]);
    expect(onChange.mock.lastCall?.[0].zoom).toBe(2);
  });
});
