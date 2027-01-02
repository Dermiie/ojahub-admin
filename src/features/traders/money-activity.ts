import { ArrowLeftRight, Check, Landmark, Monitor, Smartphone, Tag } from 'lucide-react';

// Sample data until the API is ready. Draft shapes: confirm with the backend team.
export interface Payment {
  reference: string;
  customer: string;
  method: 'Transfer' | 'Cash' | 'Card' | 'POS';
  status: 'verified' | 'recorded' | 'review';
  shortBy?: number;
  amount: number;
  when: string;
}

export const PAYMENTS: Payment[] = [
  { reference: 'OJH-PAY-58213', customer: 'Emeka Stores', method: 'Transfer', status: 'verified', amount: 85000, when: 'Today, 3:58pm' },
  { reference: 'OJH-PAY-58209', customer: 'Mama Tunde', method: 'Cash', status: 'recorded', amount: 20000, when: 'Today, 2:20pm' },
  { reference: 'OJH-PAY-58190', customer: 'Kemi Adeyemi', method: 'Card', status: 'verified', amount: 30000, when: 'Today, 1:05pm' },
  { reference: 'OJH-PAY-58151', customer: 'Chidi & Sons', method: 'Transfer', status: 'verified', amount: 210000, when: 'Today, 9:05am' },
  { reference: 'OJH-PAY-58244', customer: 'Ngozi Fabrics Onitsha', method: 'Transfer', status: 'review', shortBy: 5000, amount: 300000, when: 'Today, 4:19pm' },
];

export const PLAN_PAYMENTS = [
  ['27 Oct 2026', 'Yearly · ₦48,000 · paid'],
  ['20 Sep 2026', 'Monthly · ₦5,000 · paid'],
  ['20 Aug 2026', 'Monthly · card declined, retried and paid'],
];

export const ACTIVITY = [
  { icon: Smartphone, title: 'Signed in', detail: 'Tecno Camon 20 · OjaHub app · Lagos', when: 'Today, 8:02am' },
  { icon: Landmark, title: 'Changed payout account', detail: 'From GTBank •••• 1102 to Access Bank •••• 6789 · confirmed with SMS code', when: '3 Nov, 4:15pm' },
  { icon: Tag, title: 'Turned on part payments', detail: 'Smallest part: ₦50,000', when: '2 Nov, 11:30am' },
  { icon: Monitor, title: 'Signed in on a new device', detail: 'Chrome on Windows · Lagos', when: '1 Nov, 6:12pm' },
  { icon: ArrowLeftRight, title: 'Upgraded plan', detail: 'Monthly to Yearly · ₦48,000', when: '27 Oct, 10:40am' },
  { icon: Check, title: 'Created account', detail: 'Verified phone 0800 000 0000', when: '27 Oct, 10:31am' },
];

export const DEVICES = [
  ['Tecno Camon 20 · app', 'Active now'],
  ['Chrome on Windows', 'Yesterday, 6:12pm'],
];
