import { Dialog } from '@base-ui/react/dialog';
import { X } from 'lucide-react';

const button = 'h-11 rounded-full px-5 text-b2-medium';
const outline = `${button} border border-border-strong`;

export default function TurnOnPlanDialog({ onTrial }: { onTrial: boolean }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className={`${button} bg-primary-base text-text-inverse hover:bg-primary-hover`}>
        Turn on plan
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/30" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-135 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-background-main p-6">
          <Dialog.Close aria-label="Close" className="absolute top-6 right-6 rounded-full bg-background-card p-2">
            <X className="size-4" />
          </Dialog.Close>
          <Dialog.Title className="pr-12 text-h4-bold">Turn on a plan by hand</Dialog.Title>
          <Dialog.Description className="text-b2-regular text-text-secondary">
            For traders who paid outside the app.
          </Dialog.Description>

          {/* TODO: plan form fields */}

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            {onTrial && (
              // TODO: extend the trial by 7 days
              <button type="button" className={`${outline} mr-auto`}>
                Give 7 more days
              </button>
            )}
            <Dialog.Close className={outline}>Cancel</Dialog.Close>
            {/* TODO: submit the form */}
            <button type="button" className={`${button} bg-primary-base text-text-inverse`}>
              Turn on plan
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
