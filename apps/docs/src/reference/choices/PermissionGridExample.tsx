import { useState, type FC } from 'react';

import { PermissionGrid, type Option, type PermissionRole, type Permissions } from '@everykit/ui';

type Role = 'owner' | 'editor' | 'guest';
type Action = 'read' | 'write' | 'invite';

const ROLES: readonly PermissionRole<Role>[] = [
  { value: 'owner', label: 'Owner', locked: true },
  { value: 'editor', label: 'Editor' },
  { value: 'guest', label: 'Guest' },
];

const ACTIONS: readonly Option<Action>[] = [
  { value: 'read', label: 'Read notes' },
  { value: 'write', label: 'Change notes' },
  { value: 'invite', label: 'Invite people' },
];

const PermissionGridExample: FC = () => {
  const [rights, setRights] = useState<Permissions<Action, Role>>({
    read: ['owner', 'editor', 'guest'],
    write: ['owner', 'editor'],
    invite: ['owner'],
  });

  return (
    <PermissionGrid
      label="Who may do what"
      roles={ROLES}
      actions={ACTIONS}
      value={rights}
      onChange={setRights}
    />
  );
};

export { PermissionGridExample };
