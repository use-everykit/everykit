import { type FC } from 'react';

import { Cover, Line, Play, Progress } from './parts';

const Iphone: FC = () => (
  <>
    <rect x={252} y={292} width={118} height={232} rx={25} fill="var(--ink)" />
    <rect x={258} y={298} width={106} height={220} rx={19} fill="var(--canvas)" />
    <rect x={295} y={304} width={32} height={9} rx={4.5} fill="var(--ink)" />
    <Cover x={268} y={324} width={86} height={86} corner={11} />
    <Line x={268} y={430} size={12.5} bold>
      Rowing Home
    </Line>
    <Line x={268} y={443} size={9} color="var(--muted)">
      The Harbor Lights
    </Line>
    <Progress x={268} y={454} width={86} />
    <Play x={311} y={485} radius={15} />
    <path
      d="M277 478v14M288 478v14l-9-7zM345 478v14M334 478v14l9-7z"
      fill="var(--ink)"
      stroke="var(--ink)"
    />
  </>
);

const LINES = ['We rowed out', 'at first light', 'The harbor', 'still asleep'] as const;

const AndroidPhone: FC = () => (
  <>
    <rect x={386} y={304} width={114} height={224} rx={18} fill="var(--ink)" />
    <rect x={391} y={309} width={104} height={214} rx={13} fill="var(--canvas)" />
    <circle cx={443} cy={318} r={3.5} fill="var(--ink)" />
    {LINES.map((line, index) => (
      <Line
        key={line}
        x={401}
        y={347 + index * 19}
        size={12.5}
        bold
        color={index < 2 ? 'var(--muted)' : 'var(--ink)'}
      >
        {line}
      </Line>
    ))}
    <rect x={397} y={428} width={92} height={44} rx={11} fill="var(--surface)" />
    <Cover x={402} y={433} width={34} height={34} corner={7} />
    <Progress x={443} y={448} width={18} />
    <Play x={475} y={450} radius={9} />
    <rect x={397} y={478} width={92} height={36} rx={11} fill="var(--tint)" />
    <rect x={403} y={484} width={26} height={24} rx={8} fill="var(--primary)" />
    <circle cx={443} cy={496} r={5} fill="var(--onTint)" opacity={0.55} />
    <circle cx={470} cy={496} r={5} fill="var(--onTint)" opacity={0.55} />
  </>
);

export { AndroidPhone, Iphone };
