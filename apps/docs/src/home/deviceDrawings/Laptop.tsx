import { type FC } from 'react';

import { Cover, Line, Play, Progress } from './parts';

const SONGS = ['Rowing Home', 'Slow Ferry', 'Low Tide', 'Copper Wire'] as const;

const Laptop: FC = () => (
  <>
    <rect x={36} y={222} width={262} height={176} rx={13} fill="var(--ink)" />
    <rect x={43} y={229} width={248} height={162} rx={7} fill="var(--canvas)" />
    <path d="M14 398h306l-10 13q-3 4-8 4H32q-5 0-8-4z" fill="var(--ink)" />
    <path d="M43 236q0-7 7-7h77v162H50q-7 0-7-7z" fill="var(--surface)" />
    <circle cx={55} cy={241} r={3.5} fill="var(--bad)" />
    <circle cx={66} cy={241} r={3.5} fill="var(--accent)" />
    <circle cx={77} cy={241} r={3.5} fill="var(--good)" />
    {SONGS.map((song, index) => (
      <g key={song}>
        {index === 0 && <rect x={49} y={255} width={74} height={21} rx={6} fill="var(--primary)" />}
        <Line
          x={54}
          y={269 + index * 24}
          size={9}
          bold={index === 0}
          color={index === 0 ? 'var(--onPrimary)' : 'var(--ink)'}
        >
          {song}
        </Line>
      </g>
    ))}
    <Cover x={140} y={242} width={138} height={82} corner={8} />
    <Line x={140} y={343} size={13} bold>
      Rowing Home
    </Line>
    <Progress x={140} y={353} width={104} />
    <Play x={264} y={350} radius={11} />
  </>
);

export { Laptop };
