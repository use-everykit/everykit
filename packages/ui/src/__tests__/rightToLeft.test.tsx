import { fireEvent, render, screen } from '@testing-library/react-native';
import { type FC, type ReactElement, type ReactNode } from 'react';

import { LeftToRight, Text } from '../base';
import { Slider } from '../choices';
import { EverykitProvider } from '../EverykitProvider';
import {
  FormatBar,
  MoneyField,
  PasswordField,
  TextField,
  useRichText,
  type TextBlock,
} from '../fields';
import { AudioPlayer } from '../media';
import { Dialog } from '../overlays';
import { arabicLabels, isolate, useIsRtl } from '../theme';

const Arabic: FC<{ readonly children: ReactNode }> = ({ children }) => (
  <EverykitProvider locale="ar" direction="rtl" labels={arabicLabels} numerals="arab">
    {children}
  </EverykitProvider>
);

const renderArabic = async (page: ReactElement): Promise<void> => {
  await render(page, { wrapper: Arabic });
};

const Side: FC<{ readonly id: string }> = ({ id }) => (
  <Text testID={id}>{useIsRtl() ? 'right' : 'left'}</Text>
);

const Toolbar: FC = () => (
  <FormatBar editor={useRichText([], jest.fn<void, [readonly TextBlock[]]>())} />
);

const PLAYER = {
  title: 'نسم علينا الهوى',
  artist: 'فيروز',
  picture: null,
  duration: 200,
  isPlaying: false,
  onPlayingChange: jest.fn<void, [boolean]>(),
  onPrevious: jest.fn<void, []>(),
};

describe('right to left', () => {
  it('starts each field on the right and keeps passwords and amounts in their own order', async () => {
    await renderArabic(
      <>
        <TextField label="الاسم" value="" />
        <TextField label="البريد" value="" keyboardType="email-address" />
        <PasswordField label="كلمة السر" value="" onChange={jest.fn<void, [string]>()} />
        <MoneyField
          label="المبلغ"
          value="12.5"
          currency="EUR"
          onChange={jest.fn<void, [string]>()}
        />
      </>,
    );

    const own = { textAlign: 'right', writingDirection: 'ltr' } as const;
    expect(screen.getByLabelText('الاسم')).toHaveStyle({ textAlign: 'right' });
    expect(screen.getByLabelText('البريد')).toHaveStyle(own);
    expect(screen.getByLabelText('كلمة السر')).toHaveStyle(own);
    expect(screen.getByLabelText('المبلغ, EUR')).toHaveStyle({ ...own, letterSpacing: 0 });
    expect(screen.getByDisplayValue('١٢٫٥')).toBeOnTheScreen();
  });

  it('puts parts in order when there is no letter outside them', async () => {
    await renderArabic(
      <>
        <Text testID="parts">{`${isolate('الطاولة ٣')}، ${isolate('٤ كراسٍ')}`}</Text>
        <Text testID="pieces">
          {isolate('Porto')}، {isolate('٩:٠٠ م')}
        </Text>
        <Text testID="sentence">Bring your boots.</Text>
      </>,
    );

    expect(screen.getByTestId('parts')).toHaveStyle({ writingDirection: 'rtl' });
    expect(screen.getByTestId('pieces')).toHaveStyle({ writingDirection: 'rtl' });
    expect(screen.getByTestId('sentence')).not.toHaveStyle({ writingDirection: 'rtl' });
  });

  it('takes both kinds of digits and hands over western ones', async () => {
    const onChange = jest.fn<void, [string]>();
    await renderArabic(<MoneyField label="المبلغ" value="" currency="EUR" onChange={onChange} />);
    const field = screen.getByLabelText('المبلغ, EUR');

    await fireEvent.changeText(field, '٣٤٫٥');
    expect(onChange).toHaveBeenLastCalledWith('34.5');
    await fireEvent.changeText(field, '34.5');
    expect(onChange).toHaveBeenLastCalledWith('34.5');
  });

  it('raises a slider with the arrow that points along the text', async () => {
    const onChange = jest.fn<void, [number]>();
    await renderArabic(<Slider label="الصوت" value={40} onChange={onChange} />);
    const press = async (key: string): Promise<void> => {
      await fireEvent(screen.getByRole('slider'), 'keyDown', {
        nativeEvent: { key },
        preventDefault: jest.fn<void, []>(),
      });
    };

    expect(screen.getByText('٤٠')).toBeOnTheScreen();
    await press('ArrowLeft');
    expect(onChange).toHaveBeenLastCalledWith(41);
    await press('ArrowRight');
    expect(onChange).toHaveBeenLastCalledWith(39);
  });

  it('seeks through a song from left to right', async () => {
    const onSeek = jest.fn<void, [number]>();
    await renderArabic(<AudioPlayer {...PLAYER} position={65} onSeek={onSeek} />);

    expect(screen.getByText('١:٠٥', { includeHiddenElements: true })).toBeOnTheScreen();
    await fireEvent(screen.getByRole('slider'), 'keyDown', {
      nativeEvent: { key: 'ArrowRight' },
      preventDefault: jest.fn<void, []>(),
    });
    expect(onSeek).toHaveBeenLastCalledWith(70);
  });

  it('gives a dialog the direction of the page behind it', async () => {
    await renderArabic(
      <Dialog open title="حذف الصورة؟" onClose={jest.fn<void, []>()}>
        <Side id="dialog" />
      </Dialog>,
    );
    expect(screen.getByTestId('dialog')).toHaveTextContent('right');
  });

  it('lets a part of the page run the other way', async () => {
    await renderArabic(
      <>
        <Side id="page" />
        <LeftToRight>
          <Side id="plan" />
        </LeftToRight>
        <EverykitProvider locale="en" direction="ltr">
          <Side id="english" />
        </EverykitProvider>
      </>,
    );
    expect(screen.getByTestId('page')).toHaveTextContent('right');
    expect(screen.getByTestId('plan')).toHaveTextContent('left');
    expect(screen.getByTestId('english')).toHaveTextContent('left');
  });

  it('offers no italics for letters that have none', async () => {
    await renderArabic(<Toolbar />);
    expect(screen.getByRole('checkbox', { name: 'غامق' })).toBeOnTheScreen();
    expect(screen.queryByRole('checkbox', { name: 'مائل' })).toBeNull();
  });
});
