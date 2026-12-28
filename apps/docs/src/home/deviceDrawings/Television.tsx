import { type FC } from 'react';

import { Cover, Line, Play, Progress } from './parts';

const Television: FC = () => (
  <>
    <path d="M290 268h100l12 16H278z" fill="var(--ink)" />
    <rect x={142} y={36} width={396} height={234} rx={16} fill="var(--ink)" />
    <rect x={150} y={44} width={380} height={218} rx={9} fill="var(--canvas)" />
    <Cover x={172} y={66} width={150} height={132} corner={12} />
    <Line x={342} y={104} size={23} bold>
      Rowing Home
    </Line>
    <Line x={342} y={125} size={13} color="var(--muted)">
      The Harbor Lights
    </Line>
    <Progress x={342} y={146} width={164} />
    <circle cx={367} cy={182} r={21} fill="none" stroke="var(--ink)" strokeWidth={2.5} />
    <Play x={367} y={182} radius={16} />
    <rect x={398} y={169} width={48} height={26} rx={13} fill="var(--tint)" />
    <rect x={454} y={169} width={48} height={26} rx={13} fill="var(--tint)" />
  </>
);

export { Television };
