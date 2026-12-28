# Everykit docs

The documentation of `@everykit/ui`, made with the library itself. It is a website only.

```sh
npm install
npm run docs
```

Run both at the root of the repository. Then open http://localhost:8081.

## Folders

| Path                          | Holds                                                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `src/app`                     | The pages. `guides` and `platforms` have one file each, and `actions/[name].tsx` and so on draw the reference. |
| `src/catalog`                 | The names, summaries and search words of all pages.                                                            |
| `src/reference`               | For each group the examples, and in `details.ts` the notes, the related pages and texts for props.             |
| `src/home`                    | The examples on the home page, one file for each subject.                                                      |
| `src/components`, `src/theme` | What the pages are made of.                                                                                    |
| `scripts/writeApi.ts`         | Reads the props, types and comments of the library and writes them to `src/reference/*/api.ts`.                |

The `api.ts` files are not in git. `npm run api` writes them, and every other script here runs it first. While the site is running, run it again after a change in the library or in an example.

## Add a page

1. Add the name to its group in `src/catalog`.
2. Write `src/reference/<group>/<Name>Example.tsx` and list it in `examples.ts`. The page shows both the result and the code of this file.
3. Add notes and related pages to `details.ts`. Props get their text from the comment in the library. Those without one need a text here.

`npm test` fails when an export has no page, a prop has no text or a link leads nowhere.

## Publish

The site is at https://use-everykit.github.io/everykit/. A push to `main` that changes the docs or the library publishes it again, with `.github/workflows/docs.yml`.

To write the same files on your computer:

```sh
EXPO_PUBLIC_SITE_URL=https://use-everykit.github.io/everykit npm run export --workspace docs
```

This writes a page of HTML for every route to `dist`, with a sitemap. The pages expect to be in the folder that `baseUrl` in `app.json` names. For a host of its own, take `baseUrl` out. Without the address, the pages have no canonical links and there is no sitemap.
