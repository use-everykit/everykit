import { useState, type FC } from 'react';

import { WatchButton, WatchDialog, WatchList, WatchScreen } from '@everykit/ui';

import { useText, watchQuestionsText } from '@/i18n';

import { type WatchPageProps } from './types';

type Asked = 'delete' | 'call';

const WatchQuestions: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchQuestionsText);
  const [asked, setAsked] = useState<Asked | null>(null);
  const [isDeleted, setIsDeleted] = useState<boolean>(false);

  return (
    <>
      <WatchScreen showsTime title={text.title} onBack={onBack}>
        <WatchList>
          <WatchButton
            variant="danger"
            icon="trash"
            disabled={isDeleted}
            onPress={() => setAsked('delete')}
          >
            {text.delete}
          </WatchButton>
          <WatchButton variant="secondary" icon="phone" onPress={() => setAsked('call')}>
            {text.call}
          </WatchButton>
        </WatchList>
      </WatchScreen>
      <WatchDialog
        danger
        open={asked === 'delete'}
        title={text.deleteTitle}
        detail={text.deleteDetail}
        action={text.deleteAction}
        onClose={() => setAsked(null)}
        onConfirm={() => {
          setIsDeleted(true);
          setAsked(null);
        }}
      />
      <WatchDialog
        open={asked === 'call'}
        title={text.callTitle}
        onClose={() => setAsked(null)}
        onConfirm={() => setAsked(null)}
      />
    </>
  );
};

export { WatchQuestions };
