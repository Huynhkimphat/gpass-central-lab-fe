import { DetailList } from './detail-list';

export function PaymentDetail() {
  return (
    <div className='ml-11 p-4 bg-muted/30 rounded-lg border-l-2 border-primary'>
      <h4 className='text-sm font-semibold mb-3'>Payment Information</h4>
      <DetailList
        items={[
          { label: 'Transaction ID', value: 'PAY-2025-001234' },
          { label: 'Amount', value: '฿2,500.00' },
          { label: 'Payment Method', value: 'Bank Transfer' },
          { label: 'Payment Date', value: 'March 1, 2025' },
          { label: 'Transaction Reference', value: 'TXN-20250301-5678' },
          { label: 'Status', value: 'Completed' },
        ]}
      />
    </div>
  );
}
