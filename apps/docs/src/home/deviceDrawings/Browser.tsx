import { type FC } from 'react';

import { Cover, Line, Play, Progress } from './parts';

const Browser: FC = () => (
  <>
    <rect x={390} y={226} width={266} height={184} rx={14} fill="var(--ink)" />
    <rect x={393} y={252} width={260} height={155} rx={11} fill="var(--canvas)" />
    <circle cx={407} cy={239} r={3.5} fill="var(--canvas)" opacity={0.5} />
    <circle cx={418} cy={239} r={3.5} fill="var(--canvas)" opacity={0.5} />
    <rect x={434} y={232} width={150} height={14} rx={7} fill="var(--canvas)" opacity={0.22} />
    <Cover x={518} y={266} width={121} height={84} corner={8} />
    <Line x={518} y={369} size={13} bold>
      Rowing Home
    </Line>
    <Progress x={518} y={379} width={88} />
    <Play x={627} y={377} radius={11} />
  </>
);

export { Browser };
