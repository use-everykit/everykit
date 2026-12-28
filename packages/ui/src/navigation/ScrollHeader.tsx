import { type FC } from 'react';

import { Header, type HeaderProps } from './Header';
import { type HeaderScroll } from './useHeaderScroll';

interface ScrollHeaderProps extends Pick<HeaderProps, 'onBack' | 'actions'> {
  readonly title: string;
  /** From `useHeaderScroll`. */
  readonly scroll: HeaderScroll;
}

/** Stays above a list. It fills once something is below it, and takes over the large title. */
const ScrollHeader: FC<ScrollHeaderProps> = ({ title, scroll, ...headerProps }) => {
  return (
    <Header {...headerProps} {...(scroll.isTitleGone && { title })} raised={scroll.isRaised} />
  );
};

export { ScrollHeader, type ScrollHeaderProps };
