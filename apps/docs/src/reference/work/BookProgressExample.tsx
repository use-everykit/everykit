import { useState, type FC } from 'react';

import { BookProgress } from '@everykit/ui';

const BookProgressExample: FC = () => {
  const [page, setPage] = useState<number>(184);

  return (
    <BookProgress
      title="The Salt Road"
      author="Ingrid Solberg"
      pages={312}
      page={page}
      onChange={setPage}
      pagesPerEvening={25}
    />
  );
};

export { BookProgressExample };
