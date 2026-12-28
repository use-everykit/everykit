import { type FC, type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

import { Pressable } from '@everykit/ui';

import { addressOf } from '@/catalog';

interface PageLinkProps {
  readonly href: string;
  readonly isOpen?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
}

/** The types of React Native have no `href`, which turns a view into a link on the web. */
const PageLink: FC<PageLinkProps> = ({ href, isOpen = false, style, children }) => (
  <Pressable
    {...{ href: addressOf(href) }}
    role="link"
    aria-current={isOpen ? 'page' : undefined}
    style={style}
  >
    {children}
  </Pressable>
);

export { PageLink };
