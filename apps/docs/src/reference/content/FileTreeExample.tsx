import { useState, type FC } from 'react';

import { FileTree, type FileNode } from '@everykit/ui';

const FILES: readonly FileNode[] = [
  {
    id: 'house',
    name: 'House',
    children: [
      { id: 'contract', name: 'purchase-contract.pdf', detail: '2.1 MB' },
      {
        id: 'plans',
        name: 'Plans',
        children: [{ id: 'kitchen', name: 'kitchen.png', icon: 'image', detail: '640 kB' }],
      },
    ],
  },
  { id: 'taxes', name: 'Taxes', children: [{ id: '2026', name: 'taxes-2026.pdf' }] },
  { id: 'readme', name: 'read-me-first.txt', icon: 'file-text', detail: '3 kB' },
];

const FileTreeExample: FC = () => {
  const [open, setOpen] = useState<readonly string[]>(['house']);
  const [file, setFile] = useState<string>('contract');

  return (
    <FileTree
      label="Documents"
      nodes={FILES}
      open={open}
      onOpenChange={setOpen}
      value={file}
      onChange={setFile}
    />
  );
};

export { FileTreeExample };
