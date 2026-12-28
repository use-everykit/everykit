import { Platform } from 'react-native';

interface CurrentPageProps {
  readonly 'aria-selected'?: boolean;
  readonly 'aria-current'?: 'page' | undefined;
}

/** Browsers mark the open page with `aria-current`. Elsewhere `aria-selected` comes closest. */
const currentPage = (isCurrent: boolean): CurrentPageProps =>
  Platform.OS === 'web'
    ? { 'aria-current': isCurrent ? 'page' : undefined }
    : { 'aria-selected': isCurrent };

export { currentPage };
