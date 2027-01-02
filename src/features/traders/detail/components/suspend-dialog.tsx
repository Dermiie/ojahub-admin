import { Ban } from 'lucide-react';
import { Dialog } from '@base-ui/react/dialog';
import DialogShell from './dialog-shell';
import { danger, field, outline, redBox } from './styles';

export default function SuspendDialog({ name, onConfirm }: { name: string; onConfirm?: (data: FormData) => void }) {
  return (
    <DialogShell trigger={<><Ban className="size-4" aria-hidden="true" />Suspend</>} triggerClass={`${danger} inline-flex items-center gap-2`} title={`Suspend ${name}?`} description="You can reactivate them at any time." onSubmit={onConfirm}>
      <label className="block text-b2-medium">
        Reason
        <select name="reason" required defaultValue="" className={field}>
          <option value="" disabled>Choose a reason</option>
          {/* TODO: confirm the list of reasons */}
          <option>Customer complaints</option>
          <option>Other</option>
        </select>
      </label>
      <div className={redBox}>
        <p className="font-bold">While suspended, {name}:</p>
        <p>can’t sign in, create invoices or move stock</p>
        <p>customers can’t pay open invoices (they’ll see “Payments paused”)</p>
        <p>money already received still settles to their bank</p>
      </div>
      <label className="flex gap-3 text-b2-regular">
        <input type="checkbox" name="sendSms" defaultChecked className="accent-primary-base" />
        Send the trader an SMS explaining why
      </label>
      <div className="flex justify-end gap-3">
        <Dialog.Close className={outline}>Cancel</Dialog.Close>
        <button type="submit" className={`${danger} bg-error-base! text-text-inverse!`}>Suspend trader</button>
      </div>
    </DialogShell>
  );
}
