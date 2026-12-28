import { type FC } from 'react';

import { EverykitProviderExample } from './EverykitProviderExample';
import { FirstFocusExample } from './FirstFocusExample';
import { FocusAreaExample } from './FocusAreaExample';
import { GroupExample } from './GroupExample';
import { IconExample } from './IconExample';
import { LeftToRightExample } from './LeftToRightExample';
import { NoticeExample } from './NoticeExample';
import { OverlayExample } from './OverlayExample';
import { PressableExample } from './PressableExample';
import { ScrollViewExample } from './ScrollViewExample';
import { TextExample } from './TextExample';
import { TextInputExample } from './TextInputExample';

const examples: Readonly<Record<string, FC>> = {
  EverykitProvider: EverykitProviderExample,
  Text: TextExample,
  Icon: IconExample,
  Group: GroupExample,
  Notice: NoticeExample,
  Pressable: PressableExample,
  TextInput: TextInputExample,
  ScrollView: ScrollViewExample,
  Overlay: OverlayExample,
  LeftToRight: LeftToRightExample,
  FocusArea: FocusAreaExample,
  FirstFocus: FirstFocusExample,
};

export { examples };
