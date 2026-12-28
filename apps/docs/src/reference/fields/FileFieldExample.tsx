import { useState, type FC } from 'react';

import { FileField, type PickedFile } from '@everykit/ui';

const PICKED: PickedFile = { id: 'payslip', name: 'payslip-march.pdf', size: 184_000 };

const FileFieldExample: FC = () => {
  const [files, setFiles] = useState<readonly PickedFile[]>([
    { id: 'passport', name: 'passport.jpg', icon: 'image', progress: 0.6 },
    { id: 'lease', name: 'lease-signed.pdf', error: 'Larger than 10 MB' },
  ]);

  return (
    <FileField
      label="Documents for the landlord"
      files={files}
      // Open the file picker of your app here.
      onPick={() => setFiles([...files.filter(({ id }) => id !== PICKED.id), PICKED])}
      onRemove={({ id }) => setFiles(files.filter((file) => file.id !== id))}
      hint="PDF or photo, up to 10 MB"
    />
  );
};

export { FileFieldExample };
