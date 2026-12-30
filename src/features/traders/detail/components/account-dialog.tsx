import { KeyRound, LogOut, Mail, TriangleAlert } from 'lucide-react';
import StatusBadge from '@/components/status-badge';
import DialogShell from './dialog-shell';
import { field, outline, primary } from './styles';

interface Props {
  name: string;
  email: string;
  phone: string;
  verified: boolean;
  lastSignIn: string;
  onResetLink?: () => void;
  onResendVerification?: () => void;
  onSignOutAll?: () => void;
  onChangeEmail?: (data: FormData) => void;
}

export default function AccountDialog({ name, email, phone, verified, lastSignIn, onResetLink, onResendVerification, onSignOutAll, onChangeEmail }: Props) {
  const rows = [
    { icon: KeyRound, title: 'Send password reset link', text: `Emails a link to ${email}. It works for 1 hour.`, label: 'Send link', action: onResetLink },
    { icon: Mail, title: 'Resend verification email', text: verified ? 'The email is already verified.' : `Sends it again to ${email}.`, label: verified ? 'Not needed' : 'Resend', action: onResendVerification, off: verified },
    { icon: LogOut, title: 'Sign out of all devices', text: 'Use if the phone is lost. They sign in again with their password.', label: 'Sign out', action: onSignOutAll },
  ];

  return (
    <DialogShell trigger={<><KeyRound className="size-4" aria-hidden="true" />Account</>} triggerClass={`${outline} inline-flex items-center gap-2`} title="Account and sign-in" description={`Help ${name} get back into their account.`} onSubmit={onChangeEmail}>
      <div className="rounded-2xl bg-background-card p-4">
        <div className="flex items-start justify-between gap-3">
          <p className="text-b3-regular text-text-secondary">
            Signs in with <strong className="block text-b1-medium break-all text-text-primary">{email}</strong>
          </p>
          <StatusBadge tone={verified ? 'green' : 'orange'} label={verified ? 'Verified' : 'Not verified'} />
        </div>
        <p className="mt-2 text-b3-regular text-text-secondary">Last signed in {lastSignIn}</p>
      </div>
      {rows.map(({ icon: Icon, ...row }) => (
        <div key={row.title} className="flex items-center gap-3 border-b border-border-subtle pb-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-background-card text-icon-grey">
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <div className="mr-auto">
            <p className="text-b2-medium">{row.title}</p>
            <p className="text-b3-regular text-text-secondary">{row.text}</p>
          </div>
          {row.off ? (
            <span className="shrink-0 text-b3-medium text-text-secondary">{row.label}</span>
          ) : (
            <button type="button" onClick={row.action} className={`${outline} shrink-0`}>{row.label}</button>
          )}
        </div>
      ))}
      <div className="space-y-3 rounded-2xl border border-border-subtle p-4">
        <p className="text-b1-medium font-bold">Change sign-in email</p>
        <label className="block text-b2-medium">
          New email
          <input type="email" name="email" required className={field} />
        </label>
        <p className="text-b3-regular text-text-secondary">
          We send a confirmation link to the new email. The change only happens once it is clicked.
        </p>
        <p className="flex gap-2 rounded-2xl bg-warning-subtle p-4 text-b3-regular">
          <TriangleAlert className="size-4 shrink-0 text-warning-hover" aria-hidden="true" />
          <span>Call first on <strong>{phone}</strong> (the number on file) to make sure the request is real.</span>
        </p>
        <button type="submit" className={`${primary} ml-auto flex items-center gap-2`}>
          <Mail className="size-4" aria-hidden="true" />
          Send confirmation link
        </button>
      </div>
      <p className="text-b3-regular text-text-secondary">Every action here is added to the Activity tab.</p>
    </DialogShell>
  );
}
