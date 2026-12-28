type IconMark = 'plus' | 'minus' | 'check' | 'x' | 'dot';

const marks: Readonly<Record<IconMark, string>> = {
  plus: 'M18.5 15.8v5.4M15.8 18.5h5.4',
  minus: 'M15.8 18.5h5.4',
  check: 'm15.7 18.6 2 2 3.7-4',
  x: 'm16.5 16.5 4 4M20.5 16.5l-4 4',
  dot: 'M15.9 18.5a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z',
};

export { marks, type IconMark };
