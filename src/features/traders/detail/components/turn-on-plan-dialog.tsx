import { Power } from 'lucide-react';
import { Dialog } from '@base-ui/react/dialog';
import { useState } from 'react';
import { formatDate } from '@/lib/dateAndTime';
import DialogShell from './dialog-shell';
import { field, outline, primary } from './styles';

const PLANS = [
  { label: 'Monthly', months: 1 },
  { label: '6 months', months: 6 },
  { label: 'Yearly', months: 12 },
];

// A plan ends the day before the same date, `months` later
function endDate(start: string, months: number) {
  const date = new Date(start);
  date.setUTCMonth(date.getUTCMonth() + months);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString();
}

interface Props {
  name: string;
  onTrial: boolean;
  onConfirm?: (data: FormData) => void;
  onExtendTrial?: () => void;
}

export default function TurnOnPlanDialog({ name, onTrial, onConfirm, onExtendTrial }: Props) {
  const [months, setMonths] = useState(1);
  const [start, setStart] = useState(() => new Date().toISOString().slice(0, 10));

  return (
    <DialogShell trigger={<><Power className="size-4" aria-hidden="true" />Turn on plan</>} triggerClass={`${primary} inline-flex items-center gap-2`} title="Turn on a plan by hand" description="For traders who paid outside the app." onSubmit={onConfirm}>
      <p className="rounded-2xl bg-background-card p-4 text-b2-medium">{name}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-b2-medium">
          Plan
          <select name="months" value={months} onChange={(e) => setMonths(Number(e.target.value))} className={field}>
            {PLANS.map((p) => <option key={p.months} value={p.months}>{p.label}</option>)}
          </select>
        </label>
        <label className="text-b2-medium">
          Starts
          <input type="date" name="start" required value={start} onChange={(e) => setStart(e.target.value)} className={field} />
        </label>
      </div>
      <label className="block text-b2-medium">
        How did they pay?
        {/* TODO: confirm the other payment methods */}
        <select name="method" className={field}><option>Bank transfer to OjaHub</option></select>
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-b2-medium">
          Amount received (₦)
          <input type="number" name="amount" min="1" required placeholder="0" className={field} />
        </label>
        <label className="text-b2-medium">
          Transfer reference
          <input name="reference" required placeholder="From the bank receipt" className={field} />
        </label>
      </div>
      <label className="block text-b2-medium">
        Note for the trader’s record
        <textarea name="note" rows={2} placeholder="e.g. Paid by transfer, card expired" className={field} />
      </label>
      <p className="flex justify-between rounded-xl bg-primary-subtle p-3 text-b2-medium text-primary-active">
        <span>Plan runs</span>
        <span>{start && `${formatDate(start)} to ${formatDate(endDate(start, months))}`}</span>
      </p>
      <label className="flex gap-3 text-b2-regular">
        <input type="checkbox" name="sendReceipt" defaultChecked className="accent-primary-base" />
        Email a receipt and say they can sell again
      </label>
      <p className="text-b3-regular text-text-secondary">
        The account works fully as soon as you save. Next time, they renew in the app as usual.
      </p>
      <div className="flex flex-wrap justify-end gap-3">
        {onTrial && (
          <button type="button" onClick={onExtendTrial} className={`${outline} mr-auto`}>Give 7 more days</button>
        )}
        <Dialog.Close className={outline}>Cancel</Dialog.Close>
        <button type="submit" className={primary}>Turn on plan</button>
      </div>
    </DialogShell>
  );
}
