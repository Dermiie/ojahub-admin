import { Dialog } from '@base-ui/react/dialog';
import { ShieldCheck } from 'lucide-react';
import { formatDate } from '@/lib/dateAndTime';
import { getInitials } from '@/lib/utils';
import DialogShell from './dialog-shell';
import { outline, primary } from './styles';

interface Props {
  name: string;
  owner: string;
  plan: string;
  since?: string; // ISO date
  reason?: string;
  onConfirm?: (data: FormData) => void;
}

function summary(since?: string, reason?: string) {
  if (!since) return 'Suspended';
  const days = Math.max(0, Math.floor((Date.now() - new Date(since).getTime()) / 86_400_000));
  const ago = days === 0 ? 'today' : days === 1 ? '1 day ago' : `${days} days ago`;
  return [`Suspended ${formatDate(since)}`, reason, ago].filter(Boolean).join(' · ');
}

export default function RestoreDialog({ name, owner, plan, since, reason, onConfirm }: Props) {
  const firstName = owner.split(' ')[0];
  const icon = <ShieldCheck className="size-4" aria-hidden="true" />;

  return (
    <DialogShell trigger={<>{icon}Restore trader</>} triggerClass={`${primary} inline-flex items-center gap-2`} title={`Restore ${name}?`} description="Their account will work normally again straight away." onSubmit={onConfirm}>
      <div className="flex items-center gap-3 rounded-2xl bg-background-card p-4">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-error-light text-b3-medium text-error-base">
          {getInitials(name).slice(0, 2)}
        </span>
        <div>
          <p className="text-b1-medium font-bold">{name}</p>
          <p className="text-b3-regular text-text-secondary">{summary(since, reason)}</p>
        </div>
      </div>
      <div className="space-y-2 rounded-2xl bg-primary-subtle p-4 text-b2-regular text-primary-active">
        <p className="font-bold">Once restored, {name}:</p>
        <p>can sign in, create invoices and move stock again</p>
        <p>customers can pay their open invoices again</p>
        <p>keeps their {plan} plan (no days were lost while suspended)</p>
      </div>
      <label className="flex gap-3 text-b2-regular">
        <input type="checkbox" name="notify" defaultChecked className="accent-primary-base" />
        Send {firstName} an SMS and email to say the account is open
      </label>
      <div className="flex justify-end gap-3">
        <Dialog.Close className={outline}>Cancel</Dialog.Close>
        <button type="submit" className={`${primary} inline-flex items-center gap-2`}>{icon}Restore trader</button>
      </div>
    </DialogShell>
  );
}
