import { type IconName } from '@everykit/ui';

interface CatalogEntry {
  /** One sentence for the top of the page, lists and search engines. Takes `code`. */
  readonly summary: string;
  /** Other names people search for. */
  readonly keywords: string;
}

interface CatalogGroup {
  readonly slug: string;
  readonly title: string;
  readonly icon: IconName;
  readonly summary: string;
  readonly entries: Readonly<Record<string, CatalogEntry>>;
}

interface CatalogPage {
  readonly name: string;
  readonly path: string;
  readonly entry: CatalogEntry;
  readonly group: CatalogGroup;
}

interface GuidePage {
  readonly title: string;
  /** The title in search results, where the short one says too little. */
  readonly searchTitle: string;
  readonly path: string;
  readonly icon: IconName;
  readonly summary: string;
  readonly keywords: string;
}

interface Details {
  /** What the props do not tell, such as keys, limits and differences between platforms. */
  readonly notes: readonly string[];
  /** Names of other pages. */
  readonly related: readonly string[];
  /** For props that the library has no comment on. */
  readonly props?: Readonly<Record<string, string>>;
}

export { type CatalogEntry, type CatalogGroup, type CatalogPage, type Details, type GuidePage };
