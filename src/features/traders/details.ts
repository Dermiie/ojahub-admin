// Draft shape and sample values until the API is ready
export interface Activity {
  when: string;
  what: string;
  amount?: string;
}

export interface TraderDetails {
  businessType: string;
  phoneVerified: boolean;
  lastSignIn: string;
  locations: string;
  verifiedPercent: number;
  invoices: number;
  invoicesNote: string;
  customers: number;
  owedToThem: string;
  plan: [label: string, value: string][];
  activity: Activity[];
  trial?: { day: number; length: number; ends: string; note: string; products: number };
  suspension?: { since: string; reason: string; by: string };
}

const base: TraderDetails = {
  businessType: 'Fabrics and textiles',
  phoneVerified: true,
  lastSignIn: 'today, 9:12am · Android phone, Lagos',
  locations: '1 shop',
  verifiedPercent: 96,
  invoices: 184,
  invoicesNote: '12 waiting for payment',
  customers: 63,
  owedToThem: '₦1.24m',
  plan: [['Plan', 'Yearly · ₦48,000'], ['Renews', '27 Oct 2027'], ['Payment', 'Card •••• 4417'], ['Receiving bank account', 'Access Bank •••• 6789']],
  activity: [
    { when: 'Today, 3:58pm', what: 'Payment verified · INV-0142 from Emeka Stores', amount: '₦85,000' },
    { when: 'Today, 2:20pm', what: 'Cash recorded · INV-0141 from Mama Tunde', amount: '₦20,000' },
  ],
};

// keyed by trader id (see data.ts)
const DETAILS: Record<string, Partial<TraderDetails>> = {
  '2': {
    businessType: 'Electronics',
    plan: [['Plan', 'Monthly · turned on by hand'], ['Paid', 'Bank transfer to OjaHub · ₦5,000'], ['Turned on by', 'Admin']],
  },
  '4': {
    businessType: 'Provisions',
    invoices: 6,
    invoicesNote: '4 paid, 2 waiting',
    customers: 9,
    plan: [['Plan', 'Free trial · no card'], ['Trial ends', '25 Nov 2026'], ['After that', 'View-only until they pay']],
    trial: { day: 5, length: 7, ends: 'Wed, 25 Nov', note: 'Has looked at plans twice. Hasn’t chosen one yet', products: 12 },
  },
  '5': {
    businessType: 'Ready-made clothes',
    plan: [['Last plan', 'Monthly'], ['Ended', '21 Nov 2026'], ['Renewal', 'Failed · card expired']],
  },
  '6': {
    plan: [['Plan', 'Monthly'], ['Renews', 'Paused while suspended'], ['Payment', 'Card •••• 3318']],
    suspension: { since: '2026-11-03', reason: 'Customer complaints', by: 'Admin' },
  },
};

export const useTraderDetails = (id: string): TraderDetails => ({ ...base, ...DETAILS[id] });
