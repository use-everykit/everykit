import { useState } from 'react';
import { type ScrollViewProps, type ViewProps } from 'react-native';

/** What a `ScrollHeader`, its `ScrollTitle` and the list between them share. */
interface HeaderScroll {
  /** Something is below the bar. */
  readonly isRaised: boolean;
  /** The large title has gone up behind the bar. */
  readonly isTitleGone: boolean;
  /** Props for the list or the `ScrollView`. */
  readonly listProps: Pick<ScrollViewProps, 'onScroll' | 'scrollEventThrottle'>;
  readonly onTitleLayout: NonNullable<ViewProps['onLayout']>;
}

/** The bounce of an iPhone and half pixels do not count. */
const SLACK: number = 4;
const FRAME: number = 16;

/** Renders again only when one of the two answers changes, not on every step of the scrolling. */
const useHeaderScroll = (): HeaderScroll => {
  const [titleHeight, setTitleHeight] = useState<number>(Infinity);
  const [isRaised, setIsRaised] = useState<boolean>(false);
  const [isTitleGone, setIsTitleGone] = useState<boolean>(false);

  return {
    isRaised,
    isTitleGone,
    listProps: {
      scrollEventThrottle: FRAME,
      onScroll: ({ nativeEvent }): void => {
        const { y } = nativeEvent.contentOffset;
        setIsRaised(y > SLACK);
        setIsTitleGone(y > titleHeight);
      },
    },
    onTitleLayout: ({ nativeEvent }) => setTitleHeight(nativeEvent.layout.height),
  };
};

export { useHeaderScroll, type HeaderScroll };
