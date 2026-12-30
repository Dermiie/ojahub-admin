// Draft shape: confirm names and values with the backend team
export type TraderStatus = 'active' | 'trial' | 'ended' | 'suspended';
export type TraderPlan = 'Monthly' | '6 months' | 'Yearly' | 'Free trial';

export interface Trader {
  id: string;
  business: string;
  owner: string;
  email: string;
  phone: string;
  market: string;
  plan: TraderPlan;
  status: TraderStatus;
  flag?: 'Payout failed' | 'Under review';
  manual?: boolean; // plan turned on by hand
  received30d: number;
  trialDaysLeft?: number;
  joined: string; // ISO date
  lastActive: string; // ISO date
}
