import DialogShell from './dialog-shell';
import { field, outline, primary } from './styles';

interface Props {
  name: string;
  email: string;
  phone: string;
  verified: boolean;
  onResetLink?: () => void;
  onResendVerification?: () => void;
  onSignOutAll?: () => void;
  onChangeEmail?: (data: FormData) => void;
}

export default function AccountDialog({ name, email, phone, verified, onResetLink, onResendVerification, onSignOutAll, onChangeEmail }: Props) {
  const rows = [
    { title: 'Send password reset link', text: `Emails a link to ${email}. It works for 1 hour.`, label: 'Send link', action: onResetLink },
    { title: 'Resend verification email', text: verified ? 'The email is already verified.' : `Sends it again to ${email}.`, label: verified ? 'Not needed' : 'Resend', action: onResendVerification, off: verified },
    { title: 'Sign out of all devices', text: 'Use if the phone is lost. They sign in again with their password.', label: 'Sign out', action: onSignOutAll },
  ];

  return (
    <DialogShell trigger="Account" triggerClass={outline} title="Account and sign-in" description={`Help ${name} get back into their account.`} onSubmit={onChangeEmail}>
      {/* TODO: show last sign-in time and device */}
      <div className="rounded-2xl bg-background-card p-4 text-b2-regular">
        Signs in with <strong className="block">{email}</strong>
        {verified ? 'Verified' : 'Not verified'}
      </div>
      {rows.map((row) => (
        <div key={row.title} className="flex items-center justify-between gap-4 border-b border-border-subtle pb-3">
          <div>
            <p className="text-b2-medium">{row.title}</p>
            <p className="text-b3-regular text-text-secondary">{row.text}</p>
          </div>
          <button type="button" disabled={row.off} onClick={row.action} className={`${outline} shrink-0`}>
            {row.label}
          </button>
        </div>
      ))}
      <label className="block text-b2-medium">
        Change sign-in email
        <input type="email" name="email" required placeholder="New email" className={field} />
      </label>
      <p className="text-b3-regular text-text-secondary">
        We send a confirmation link to the new email. The change only happens once it is clicked.
      </p>
      <p className="rounded-2xl bg-warning-subtle p-4 text-b3-regular">
        Call first on <strong>{phone}</strong> (the number on file) to make sure the request is real.
      </p>
      <button type="submit" className={`${primary} ml-auto block`}>Send confirmation link</button>
      <p className="text-b3-regular text-text-secondary">Every action here is added to the Activity tab.</p>
    </DialogShell>
  );
}
