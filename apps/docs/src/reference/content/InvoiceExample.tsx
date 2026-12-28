import { useState, type FC } from 'react';

import { Invoice, useToast } from '@everykit/ui';

const InvoiceExample: FC = () => {
  const showToast = useToast();
  const [isPaid, setIsPaid] = useState<boolean>(false);
  const pay = (): void => setIsPaid(true);

  return (
    <Invoice
      number="2027-031"
      detail="Sato Garden Design for Elm Street School"
      status={
        isPaid
          ? { label: 'Paid', tone: 'good', icon: 'check' }
          : { label: 'Open', tone: 'warn', icon: 'clock' }
      }
      lines={[
        { label: 'Planting plan', amount: 420 },
        { label: 'Two days on site', amount: 760 },
        { label: 'Sales tax, 8%', amount: 94.4 },
      ]}
      total={1274.4}
      currency="USD"
      due="2027-04-30"
      onDownload={() => showToast('Saves the PDF')}
      onPay={isPaid ? undefined : pay}
    />
  );
};

export { InvoiceExample };
