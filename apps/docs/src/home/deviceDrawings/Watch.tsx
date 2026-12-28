import { type FC } from 'react';

import { PLAYED } from './parts';

const X: number = 584;
const Y: number = 460;
const RING: number = 45;
const AROUND: number = 2 * Math.PI * RING;

/** The components for watches are dark in every theme, so the colors stay. */
const Watch: FC = () => (
  <>
    <path d={`M${X - 27} ${Y - 74}h54l6 34h-66zM${X - 27} ${Y + 74}h54l6-34h-66z`} fill="#5b3a58" />
    <rect x={X + 54} y={Y - 9} width={8} height={18} rx={3} fill="#5b3a58" />
    <circle cx={X} cy={Y} r={57} fill="#8d7389" />
    <circle cx={X} cy={Y} r={52} fill="#000" />
    <circle cx={X} cy={Y} r={RING} fill="none" stroke="#40303e" strokeWidth={5} />
    <circle
      cx={X}
      cy={Y}
      r={RING}
      fill="none"
      stroke="#ffc799"
      strokeWidth={5}
      strokeLinecap="round"
      strokeDasharray={`${AROUND * PLAYED} ${AROUND}`}
      transform={`rotate(-90 ${X} ${Y})`}
    />
    <text
      x={X}
      y={Y - 12}
      fill="#fff"
      fontSize={10}
      textAnchor="middle"
      fontFamily="BricolageGrotesque_600SemiBold"
    >
      Rowing Home
    </text>
    <circle cx={X} cy={Y + 13} r={15} fill="#ffc799" />
    <path d={`M${X - 4} ${Y + 6}v14l11-7z`} fill="#2b0f27" />
  </>
);

export { Watch };
