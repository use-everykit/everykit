import { type FC } from 'react';

import { SuccessPage, useToast } from '@everykit/ui';

const SuccessPageExample: FC = () => {
  const showToast = useToast();

  return (
    <SuccessPage
      title="Table booked"
      facts={[
        { term: 'Day', detail: 'Fri, March 12' },
        { term: 'Time', detail: '7:30 PM' },
        { term: 'Guests', detail: '4' },
        { term: 'Code', detail: 'R48K' },
      ]}
      action={{ label: 'See the menu', onPress: () => showToast('Opens the menu') }}
      extras={[
        {
          icon: 'calendar',
          label: 'Add to calendar',
          onPress: () => showToast('Added to your calendar'),
        },
        { icon: 'share', label: 'Share', onPress: () => showToast('Sharing the booking') },
      ]}
    />
  );
};

export { SuccessPageExample };
