import { type FC } from 'react';
import { Linking, Platform } from 'react-native';

import { PermissionBlocked, useToast } from '@everykit/ui';

const PermissionBlockedExample: FC = () => {
  const showToast = useToast();

  const openSettings = (): void => {
    // A website cannot open the settings of the browser.
    if (Platform.OS === 'web') showToast('Open the settings of your browser');
    else void Linking.openSettings();
  };

  return (
    <PermissionBlocked
      icon="mic"
      title="The microphone is off"
      text="Voice notes need it. You turned it off for this app in the settings."
      steps={['Open settings', 'Press Permissions', 'Turn on Microphone']}
      onOpenSettings={openSettings}
      secondAction={{
        label: 'Write a note instead',
        onPress: () => showToast('Opens a new note'),
      }}
    />
  );
};

export { PermissionBlockedExample };
