import { fromPalette } from './createTheme';

const themes = {
  aubergine: fromPalette({
    deep: '#4a1942',
    tone: '#f1e1ed',
    spark: '#ffc79a',
    soft: '#f7f1f5',
    text: '#2a0f26',
    quiet: '#6b5065',
    edge: '#a48e9f',
  }),
  harbour: fromPalette({
    deep: '#0b4a5c',
    tone: '#d8ecf1',
    spark: '#ffd66b',
    soft: '#eef5f7',
    text: '#08262f',
    quiet: '#48646d',
    edge: '#809ba3',
  }),
  moss: fromPalette({
    deep: '#2f5d1e',
    tone: '#e0efd4',
    spark: '#ffb3c7',
    soft: '#f2f7ed',
    text: '#16290e',
    quiet: '#50654a',
    edge: '#8a9d80',
  }),
  brick: fromPalette({
    deep: '#96290f',
    tone: '#fbe2d9',
    spark: '#a9dce3',
    soft: '#fbf3f0',
    text: '#33110a',
    quiet: '#735147',
    edge: '#ad8d83',
  }),
} as const;

type ThemeName = keyof typeof themes;

export { themes, type ThemeName };
