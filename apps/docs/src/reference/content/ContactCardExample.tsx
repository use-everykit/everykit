import { type FC } from 'react';

import { ContactCard, ListItem, useToast } from '@everykit/ui';

const ContactCardExample: FC = () => {
  const showToast = useToast();

  return (
    <ContactCard
      person={{ name: 'Ruta Kazlauskas', variant: 'accent' }}
      detail="Piano teacher, Tuesdays at 17:00"
      actions={[
        { icon: 'phone', label: 'Call', onPress: () => showToast('Calls Ruta') },
        { icon: 'chat', label: 'Message', onPress: () => showToast('Opens the chat') },
        { icon: 'mail', label: 'Email', onPress: () => showToast('Opens a new email') },
      ]}
    >
      <ListItem icon="phone" title="+1 503 555 0142" detail="Mobile" />
      <ListItem icon="pin" title="22 Orchard Row" detail="Second floor, ring twice" />
    </ContactCard>
  );
};

export { ContactCardExample };
