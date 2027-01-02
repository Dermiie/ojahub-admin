import { CircleStop } from 'lucide-react';
import { Dialog } from '@base-ui/react/dialog';
import DialogShell from './dialog-shell';
import { danger, outline, primary, redBox } from './styles';

export default function EndPlanDialog({ name, onConfirm }: { name: string; onConfirm?: () => void }) {
  return (
    <DialogShell trigger={<><CircleStop className="size-4" aria-hidden="true" />End plan now</>} triggerClass={`${danger} inline-flex items-center gap-2`} title={`End ${name}’s plan now?`} description="For a plan turned on by mistake, or when the money never arrived." onSubmit={onConfirm}>
      <div className={redBox}>
        <p className="font-bold">Once ended, {name}:</p>
        <p>goes to view-only straight away</p>
        <p>can’t create invoices, record sales or move stock</p>
        <p>can still be paid on invoices already sent</p>
        <p>can pay for a plan in the app at any time</p>
      </div>
      <p className="text-b3-regular text-text-secondary">
        Only plans turned on by hand can be ended here. Plans paid in the app run to their end date.
      </p>
      <div className="flex justify-end gap-3">
        <Dialog.Close className={outline}>Cancel</Dialog.Close>
        <button type="submit" className={primary}>End plan</button>
      </div>
    </DialogShell>
  );
}
