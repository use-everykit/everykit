import { actions } from './actions';
import { base } from './base';
import { charts } from './charts';
import { choices } from './choices';
import { content } from './content';
import { dates } from './dates';
import { fields } from './fields';
import { health } from './health';
import { helpers } from './helpers';
import { hooks } from './hooks';
import { media } from './media';
import { messages } from './messages';
import { navigation } from './navigation';
import { overlays } from './overlays';
import { places } from './places';
import { sports } from './sports';
import { type CatalogGroup, type CatalogPage } from './types';
import { watch } from './watch';
import { work } from './work';

const GROUPS: readonly CatalogGroup[] = [
  base,
  actions,
  choices,
  fields,
  dates,
  content,
  navigation,
  overlays,
  messages,
  charts,
  media,
  places,
  health,
  sports,
  work,
  watch,
  hooks,
  helpers,
];

/** `FilterSheet` is at `filter-sheet`, and `WHOLE_PHOTO` at `whole-photo`. */
const slugOf = (name: string): string =>
  name
    .replace(/([a-z\d])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();

const pagesOf = (group: CatalogGroup): readonly CatalogPage[] =>
  Object.entries(group.entries).map(([name, entry]) => ({
    name,
    path: `/${group.slug}/${slugOf(name)}`,
    entry,
    group,
  }));

const CATALOG_PAGES: readonly CatalogPage[] = GROUPS.flatMap(pagesOf);

const pageNamed = (name: string): CatalogPage => {
  const page = CATALOG_PAGES.find((candidate) => candidate.name === name);
  if (page === undefined) throw new Error(`The catalog has no ${name}`);
  return page;
};

export { CATALOG_PAGES, GROUPS, pageNamed, pagesOf, slugOf };
