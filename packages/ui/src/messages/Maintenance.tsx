import { type FC } from 'react';

import { Text } from '../base';
import { Timeline, type TimelineProps } from '../content';
import { type MessageAction } from './action';
import { MessagePage } from './MessagePage';
import { Sign } from './Sign';

interface MaintenanceProps extends TimelineProps {
  readonly title: string;
  /** Below the steps, for people who cannot wait. */
  readonly text?: string;
  readonly action?: MessageAction;
}

const Maintenance: FC<MaintenanceProps> = ({ title, text, action, ...timelineProps }) => {
  return (
    <MessagePage top={<Sign icon="tools" tone="warn" />} title={title} secondAction={action}>
      <Timeline {...timelineProps} />
      {text !== undefined && <Text>{text}</Text>}
    </MessagePage>
  );
};

export { Maintenance, type MaintenanceProps };
