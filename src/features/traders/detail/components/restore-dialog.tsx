import { Dialog } from '@base-ui/react/dialog';
import DialogShell from './dialog-shell';
import { outline, primary } from './styles';

export default function RestoreDialog({ name, plan, onConfirm }: { name: string; plan: string; onConfirm?: (data: FormData) => void }) {
  return (
    <DialogShell trigger="Restore trader" triggerClass={primary} title={`Restore ${name}?`} description="Their account will work normally again straight away." onSubmit={onConfirm}>
      <div className="space-y-2 rounded-2xl bg-primary-subtle p-4 text-b2-regular text-primary-active">
        <p className="font-bold">Once restored, {name}:</p>
        <p>can sign in, create invoices and move stock again</p>
        <p>customers can pay their open invoices again</p>
        <p>keeps their {plan} plan (no days were lost while suspended)</p>
      </div>
      <label className="flex gap-3 text-b2-regular">
        <input type="checkbox" name="notify" defaultChecked className="accent-primary-base" />
        Send an SMS and email to say the account is open
      </label>
      <div className="flex justify-end gap-3">
        <Dialog.Close className={outline}>Cancel</Dialog.Close>
        <button type="submit" className={primary}>Restore trader</button>
      </div>
    </DialogShell>
  );
}
