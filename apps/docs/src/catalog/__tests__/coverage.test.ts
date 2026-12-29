import { existsSync } from 'node:fs';
import path from 'node:path';
import { type FC } from 'react';

import { themes } from '@everykit/ui';

import * as actions from '@/reference/actions';
import * as base from '@/reference/base';
import * as charts from '@/reference/charts';
import * as choices from '@/reference/choices';
import * as content from '@/reference/content';
import * as dates from '@/reference/dates';
import * as fields from '@/reference/fields';
import * as health from '@/reference/health';
import * as helpers from '@/reference/helpers';
import * as hooks from '@/reference/hooks';
import * as media from '@/reference/media';
import * as messages from '@/reference/messages';
import * as navigation from '@/reference/navigation';
import * as overlays from '@/reference/overlays';
import * as places from '@/reference/places';
import * as sports from '@/reference/sports';
import * as watch from '@/reference/watch';
import * as work from '@/reference/work';

import {
  CATALOG_PAGES,
  GROUPS,
  GUIDES,
  PLATFORMS,
  PROP_TEXTS,
  type ApiEntry,
  type Details,
} from '..';

interface Reference {
  readonly api: Readonly<Record<string, ApiEntry>>;
  readonly details: Readonly<Record<string, Details>>;
  readonly examples: Readonly<Record<string, FC>>;
}

const REFERENCES: Readonly<Record<string, Reference>> = {
  actions,
  base,
  charts,
  choices,
  content,
  dates,
  fields,
  health,
  helpers,
  hooks,
  media,
  messages,
  navigation,
  overlays,
  places,
  sports,
  watch,
  work,
};

const names: ReadonlySet<string> = new Set<string>(CATALOG_PAGES.map(({ name }) => name));
const paths: ReadonlySet<string> = new Set<string>(
  [...CATALOG_PAGES, ...GUIDES, ...PLATFORMS].map((page) => page.path),
);

const linksIn = (text: string): readonly string[] =>
  Array.from(text.matchAll(/\]\((\/[^)#]*)/g), ([, link = '']) => link);

describe.each(GROUPS)('$slug', ({ slug, entries }) => {
  const pages = Object.entries(entries);
  const { api, details, examples } = REFERENCES[slug] ?? { api: {}, details: {}, examples: {} };

  it('has an example for every page', () => {
    expect(pages.filter(([name]) => examples[name] === undefined).map(([name]) => name)).toEqual(
      [],
    );
    expect(Object.keys(examples).filter((name) => !(name in entries))).toEqual([]);
  });

  it('can be searched by other names', () => {
    expect(pages.filter(([, { keywords }]) => keywords === '').map(([name]) => name)).toEqual([]);
  });

  it('describes every prop', () => {
    const missing = Object.entries(api).flatMap(([name, { props }]) =>
      props
        .filter(
          (prop) =>
            prop.description === '' &&
            PROP_TEXTS[prop.name] === undefined &&
            details[name]?.props?.[prop.name] === undefined,
        )
        .map((prop) => `${name}.${prop.name}`),
    );
    expect(missing).toEqual([]);
  });

  it('describes no prop that is gone or has a comment', () => {
    const extra = Object.entries(details).flatMap(([name, { props = {} }]) =>
      Object.keys(props)
        .filter((prop) => api[name]?.props.find((found) => found.name === prop)?.description !== '')
        .map((prop) => `${name}.${prop}`),
    );
    expect(extra).toEqual([]);
  });

  it('points to pages that exist', () => {
    expect(pages.filter(([name]) => (details[name]?.related ?? []).length === 0)).toEqual([]);
    const all = Object.values(details);
    expect(all.flatMap(({ related }) => related).filter((name) => !names.has(name))).toEqual([]);
    const texts = all.flatMap(({ notes, props = {} }) => [...notes, ...Object.values(props)]);
    expect(texts.flatMap(linksIn).filter((link) => !paths.has(link))).toEqual([]);
  });
});

it.each([...GUIDES, ...PLATFORMS])('has a page for $title', (page) => {
  const file = path.resolve(__dirname, `../../app${page.path}.tsx`);
  expect(existsSync(file)).toBe(true);
});

it('names the number of themes in the summary of their guide', () => {
  const guide = GUIDES.find((page) => page.path === '/guides/themes');
  expect(guide?.summary).toContain(`${Object.keys(themes).length} finished themes`);
});

// Search results cut longer texts off, and replace very short ones with text of their own choice.
it('has texts that fit into search results', () => {
  const guides = [...GUIDES, ...PLATFORMS];
  const summaries = guides.map(({ summary }) => summary);
  expect(summaries.filter(({ length }) => length < 70 || length > 160)).toEqual([]);
  expect(guides.filter(({ searchTitle }) => searchTitle.length > 49)).toEqual([]);
  const entries = CATALOG_PAGES.map(({ entry }) => entry.summary);
  expect(entries.filter(({ length }) => length > 115)).toEqual([]);
});
