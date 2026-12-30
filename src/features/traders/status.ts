import type { TraderStatus } from './types';

export const STATUS = {
  active: { label: 'Active', tone: 'green' },
  trial: { label: 'Free trial', tone: 'orange' },
  ended: { label: 'Plan ended', tone: 'grey' },
  suspended: { label: 'Suspended', tone: 'red' },
} as const satisfies Record<TraderStatus, object>;
