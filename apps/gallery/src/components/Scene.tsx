import { type FC, type ReactNode } from 'react';
import { Circle, G, Path } from 'react-native-svg';

import { useTheme } from '@everykit/ui';

import { Drawing } from './Drawing';
import { Mirrored } from './Mirrored';

type SceneName = 'coast' | 'wood' | 'peaks' | 'table' | 'bare' | 'done';

interface SceneProps {
  readonly name: SceneName;
}

interface Paint {
  readonly deep: string;
  readonly dark: string;
  readonly dim: string;
  readonly pale: string;
  readonly warm: string;
  readonly light: string;
}

const drawings: Readonly<Record<SceneName, (paint: Paint) => ReactNode>> = {
  coast: ({ deep, dark, dim, pale, warm, light }) => (
    <>
      <Circle fill={warm} cx={292} cy={126} r={36} />
      <Path
        fill={dim}
        d="M0 150c50-46 84-52 120-34 34 16 60 30 100 34H0zM620 152c60-40 120-60 180-36 50 20 90 32 130 36zM-560 152c70-30 110-44 170-26 60 18 100 22 140 26z"
      />
      <Path fill={dark} d="M-800 152h2000v148H-800z" />
      <Path
        fill={deep}
        d="M-800 232c120-20 240 24 400 4s260-22 400 0c70-22 130 8 210-4s130-16 190-2c130 24 260-18 420 2s240 6 380-4v72H-800z"
      />
      <Path fill={light} d="M206 176V84l44 82zM198 176V104l-32 66z" />
      <Path fill={deep} d="M158 180h100l-16 24h-68z" />
      <Path
        stroke={pale}
        strokeWidth={4}
        d="M284 176h54M300 192h70M40 196h64M520 188h80M700 208h56M-120 180h60M-300 204h84"
      />
    </>
  ),
  wood: ({ deep, dark, warm }) => (
    <>
      <Circle fill={warm} cx={200} cy={112} r={56} />
      <Mirrored width={400}>
        <Path
          fill={dark}
          d="m36 60 42 160H-6zM122 88l34 140H88zM290 70l40 156h-80zM374 96l34 130h-68z"
        />
        <Path
          fill={deep}
          d="m84 100 48 160H36zM334 112l46 150h-92zM208 156l30 100h-60zM0 246c80-22 160-6 230-14s120-4 170 10v58H0z"
        />
      </Mirrored>
    </>
  ),
  peaks: ({ deep, dark, dim, pale, warm, light }) => (
    <>
      <Mirrored width={400}>
        <Path fill={dark} d="m0 220 92-130 64 78 78-124 166 190v66H0z" />
        <Path fill={light} d="m234 44 42 48-22 12-18-14-20 18-14-12zM92 90l24 30-24 8-20-8z" />
        <Path fill={dim} d="M0 244c110-34 240-24 400 0v56H0z" />
        <G fill={pale}>
          <Circle cx={52} cy={40} r={3} />
          <Circle cx={128} cy={58} r={2.5} />
          <Circle cx={318} cy={36} r={3} />
          <Circle cx={362} cy={90} r={2.5} />
          <Circle cx={170} cy={24} r={2.5} />
        </G>
      </Mirrored>
      <Path fill={warm} d="m176 258 50-66 50 66z" />
      <Path fill={deep} d="m212 258 14-40 14 40z" />
    </>
  ),
  table: ({ deep, dim, warm, light }) => (
    <>
      <Circle fill={light} cx={140} cy={116} r={74} />
      <Circle fill={warm} cx={140} cy={116} r={54} />
      <G fill={deep}>
        <Circle cx={140} cy={116} r={10} />
        <Circle cx={140} cy={84} r={10} />
        <Circle cx={168} cy={100} r={10} />
        <Circle cx={168} cy={132} r={10} />
        <Circle cx={140} cy={148} r={10} />
        <Circle cx={112} cy={132} r={10} />
        <Circle cx={112} cy={100} r={10} />
      </G>
      <Circle fill={deep} cx={288} cy={86} r={40} />
      <Circle fill={dim} cx={288} cy={86} r={29} />
      <Path fill={warm} d="M216 214c0-22 112-22 112 0v34H216z" />
      <Path stroke={deep} strokeWidth={5} d="m242 204-8 38M270 200l-6 44M298 204l-4 40" />
      <Path stroke={deep} strokeWidth={7} strokeLinecap="round" d="M52 60v116M224 60v116" />
    </>
  ),
  bare: ({ dark, dim }) => (
    <>
      <Path fill={dim} d="M-800 236h2000v64H-800z" />
      <Path
        fill="none"
        stroke={dark}
        strokeWidth={4}
        d="M150 40h100v84H150zM200 40v84M42 236V160h120v76M102 160v76M230 236V150M300 30l-16 34 22 20-14 30M50 60l20 16-8 24"
      />
      <Path fill={dark} d="M318 172h52v64h-52zM232 142h60v10h-60z" />
    </>
  ),
  done: ({ deep, dark, dim, pale, warm }) => (
    <>
      <Path fill={warm} d="M-800 236h2000v64H-800z" />
      <Path fill={pale} d="M150 40h100v84H150z" />
      <Path fill="none" stroke={deep} strokeWidth={5} d="M150 40h100v84H150zM200 40v84M340 0v52" />
      <Path fill={deep} d="M30 160h258v76H30zM312 52h56l-10 26h-36zM322 112h60v124h-60z" />
      <Path fill={warm} d="M22 148h274v13H22zM40 64h84v9H40z" />
      <Path fill={dim} d="M42 172h56v54H42zM108 172h56v54h-56zM174 172h104v54H174z" />
      <Path
        fill={dark}
        d="M52 38h16v26H52zM76 46h12v18H76zM96 42h18v22H96zM226 118c0-20 24-20 24 0v30h-24z"
      />
      <Path stroke={warm} strokeWidth={5} d="M334 134v26M334 178v36" />
    </>
  ),
};

const BACKGROUNDS: Readonly<Record<SceneName, keyof Paint>> = {
  coast: 'pale',
  wood: 'dim',
  peaks: 'deep',
  table: 'pale',
  bare: 'pale',
  done: 'light',
};

/** A place in the colors of the theme, where an app would show a photo. */
const Scene: FC<SceneProps> = ({ name }) => {
  const { colors } = useTheme();
  const paint: Paint = {
    deep: colors.primary,
    dark: colors.muted,
    dim: colors.line,
    pale: colors.tint,
    warm: colors.accent,
    light: colors.surface,
  };

  return (
    <Drawing width={400} height={300} background={paint[BACKGROUNDS[name]]}>
      {drawings[name](paint)}
    </Drawing>
  );
};

export { Scene };
