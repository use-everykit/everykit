# Contributing

## Layout

This is a Turborepo with npm workspaces.

| Path                                                    | Holds                                                                                                       |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `packages/ui/src/actions`, `fields`, `charts` and so on | The components, one per file, in a folder per subject.                                                      |
| `packages/ui/src/base`                                  | What the other folders are made of, such as `Text`, `Pressable` and `Group`.                                |
| `packages/ui/src/icons`                                 | `Icon` and the drawings, one file per subject.                                                              |
| `packages/ui/src/theme`                                 | Colors, corners, fonts and the provider.                                                                    |
| `packages/eslint-config`, `packages/typescript-config`  | Settings shared by the library and the gallery.                                                             |
| `apps/docs`                                             | The documentation, with a page for every export of the library.                                             |
| `apps/gallery`                                          | An app that shows every component.                                                                          |
| `apps/gallery/desktop`                                  | The web version of the gallery as an app for Windows, Linux and the Mac, with Electron.                     |
| `apps/gallery/mac`, `apps/gallery/apple-tv`             | The same pages on the Mac and the Apple TV. Each has a React Native of its own, so they are not workspaces. |

The gallery sorts its files by kind: `app` for routes, then `components` and `theme`. A route file holds its own screen and is named after what it shows.

## TypeScript

- Write every type out, `useState<boolean>(false)` included.
- No `any`, no `as` except `as const`, no `!`, no `@ts-ignore`. Narrow unknown data with zod or a type guard.
- Arrow functions only.
- Components are `const Button: FC<ButtonProps> = ({ label }) => {`, with the props interface above and the styles at the bottom.
- Code used twice becomes a shared helper, hook or component.
- No dynamic imports. No `Alert`, `Switch` or `Animated` from React Native.

File names: `Button.tsx` for components, `useCart.ts` for hooks, `cartStore.ts` for stores, `formatPrice.ts` for the rest.

## Imports and exports

```tsx
import { useState } from 'react';
import { View } from 'react-native';

import { Button, type ButtonProps } from '@/components';

import { type Row } from './types';
```

- Packages first, then aliases, then relative paths, with an empty line between them.
- One import per module, with types inline.
- Import another folder through its index: `@/components`, never `@/components/Button`. In the library that is `../theme`, because aliases would not resolve in a published package.
- Import a file in the same folder by its path: `./types`. Aliases are for other folders, and only the gallery has them.
- Each file ends with one `export { a, type B };`. A route ends with `export { BasketScreen as default };`.
- `index.ts` only exports.

## Platforms

- A file for one platform sits next to the common one, such as `Modal.macos.tsx` next to `Modal.tsx`, and exports the same names.
- Take `Modal`, `ScrollView` and `useWindowSize` from `../base`, not from React Native. The versions there also work on the Mac.
- A `FlatList` or `SectionList` needs the styles of `useScrollDirection()`.

## Components

- Colors come from `useTheme()`, never from a hex value in a component.
- Corners come from `usePlaceStyle()`, so that a component fits into a `Group`.
- Set `minHeight` rather than `height` around text, as people make text larger.
- Use `role` and `aria-*` props, which work on phones and on the web. Everything that can be pressed needs a name.

## Documentation

Everything that `packages/ui` exports has a page in `apps/docs`. A new export needs an entry in `src/catalog`, an example and details in `src/reference`. `npm test` names what is missing. See the [README](apps/docs/README.md) there.

## Tests

Tests lie in a `__tests__` folder inside the folder they test and import the file by a relative path.

## Before a commit

Run `npm run format`, `npm run typecheck`, `npm run lint` and `npm test` at the root. Do not edit `apps/gallery/ios` and `apps/gallery/android` by hand, as Expo generates them.

Commit subjects are one short line, such as `feat: add button`. Work goes on a branch.
