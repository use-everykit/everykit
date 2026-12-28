import { useId, type FC } from 'react';

interface BoxProps {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface CoverProps extends BoxProps {
  readonly corner?: number;
}

interface LineProps {
  readonly x: number;
  readonly y: number;
  readonly children: string;
  readonly size?: number;
  readonly bold?: boolean;
  readonly color?: string;
  readonly anchor?: 'start' | 'middle';
}

interface ProgressProps {
  readonly x: number;
  readonly y: number;
  readonly width: number;
}

interface PlayProps {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
}

/** How much of the song has played, the same on every device. */
const PLAYED: number = 0.42;

/** The cover of the song: a boat on its way home. */
const Cover: FC<CoverProps> = ({ corner = 0, ...box }) => {
  const clip = useId();

  return (
    <g clipPath={`url(#${clip})`}>
      <clipPath id={clip}>
        <rect {...box} rx={corner} />
      </clipPath>
      <svg {...box} viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">
        <path d="M-160-60h480v240h-480z" fill="var(--tint)" />
        <circle cx={104} cy={50} r={24} fill="var(--accent)" />
        <path d="M-160 82q40-10 80 0t80 0 80 0 80 0 80 0 80 0v100h-480z" fill="var(--primary)" />
        <path d="M52 74h36l-6 11H58zM69 71V42l17 29zM66 71V50L54 71z" fill="var(--ink)" />
        <path
          d="M-160 98q40-8 80 0t80 0 80 0 80 0 80 0 80 0v90h-480z"
          fill="var(--ink)"
          opacity={0.28}
        />
      </svg>
    </g>
  );
};

const Line: FC<LineProps> = ({
  x,
  y,
  children,
  size = 11,
  bold = false,
  color = 'var(--ink)',
  anchor = 'start',
}) => (
  <text
    x={x}
    y={y}
    fill={color}
    fontSize={size}
    textAnchor={anchor}
    fontFamily={bold ? 'BricolageGrotesque_600SemiBold' : 'BricolageGrotesque_400Regular'}
  >
    {children}
  </text>
);

const Progress: FC<ProgressProps> = ({ x, y, width }) => (
  <>
    <rect x={x} y={y} width={width} height={5} rx={2.5} fill="var(--tint)" />
    <rect x={x} y={y} width={width * PLAYED} height={5} rx={2.5} fill="var(--primary)" />
  </>
);

const Play: FC<PlayProps> = ({ x, y, radius }) => (
  <>
    <circle cx={x} cy={y} r={radius} fill="var(--primary)" />
    <path
      d={`M${x - radius * 0.26} ${y - radius * 0.4}v${radius * 0.8}l${radius * 0.68}-${radius * 0.4}z`}
      fill="var(--onPrimary)"
    />
  </>
);

export { Cover, Line, Play, PLAYED, Progress };
