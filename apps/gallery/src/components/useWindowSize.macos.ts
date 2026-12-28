import { useWindowSize as useMeasuredSize } from '@everykit/ui';

import { sizeOfWidth, type WindowSize } from './windowWidth';

const useWindowSize = (): WindowSize => sizeOfWidth(useMeasuredSize().width);

export { useWindowSize };
