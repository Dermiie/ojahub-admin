import { Dialog } from '@base-ui/react/dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';

interface Props {
  trigger: ReactNode;
  triggerClass: string;
  title: string;
  description: string;
  onSubmit?: (data: FormData) => void;
  children: ReactNode;
}

export default function DialogShell({ trigger, triggerClass, title, description, onSubmit, children }: Props) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className={triggerClass}>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/30" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-135 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-background-main p-6">
          <Dialog.Close aria-label="Close" className="absolute top-6 right-6 rounded-full bg-background-card p-2">
            <X className="size-4" />
          </Dialog.Close>
          <Dialog.Title className="pr-12 text-h4-bold">{title}</Dialog.Title>
          <Dialog.Description className="text-b2-regular text-text-secondary">{description}</Dialog.Description>
          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit?.(new FormData(e.currentTarget));
            }}
          >
            {children}
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
