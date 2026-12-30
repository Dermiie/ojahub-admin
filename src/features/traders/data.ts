import type { Trader } from './types';

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();

const make = (id: string, business: string, owner: string, market: string, rest: Partial<Trader>): Trader => ({
  id, business, owner, market,
  email: `${owner.split(' ')[0].toLowerCase()}@example.com`,
  phone: '0800 000 0000',
  plan: 'Monthly', status: 'active', received30d: 0,
  joined: '2026-10-27', lastActive: daysAgo(0),
  ...rest,
});

// Sample data until the API is ready
const TRADERS: Trader[] = [
  make('1', 'Adaeze Fabrics', 'Adaeze Okonkwo', 'Balogun, Lagos', { plan: 'Yearly', received30d: 4_820_000 }),
  make('2', 'Kola Electronics', 'Kola Ajayi', 'Alaba, Lagos', { manual: true, lastActive: daysAgo(45), received30d: 9_100_000 }),
  make('3', 'Ifeanyi Phones', 'Ifeanyi Obi', 'Computer Village, Lagos', { plan: '6 months', flag: 'Payout failed', received30d: 6_330_000 }),
  make('4', 'Nkechi Provisions', 'Nkechi Eze', 'Ariaria, Aba', { plan: 'Free trial', status: 'trial', trialDaysLeft: 2, lastActive: daysAgo(1), received30d: 214_500 }),
  make('5', 'Bisi Collections', 'Bisi Adeyemi', 'Idumota, Lagos', { status: 'ended', lastActive: daysAgo(12), received30d: 910_000 }),
  make('6', 'Halima Textiles', 'Halima Sani', 'Kantin Kwari, Kano', { status: 'suspended', lastActive: daysAgo(30) }),
];

// TODO: replace the insides with useQuery calls; the pages can stay the same
export const useTraders = () => TRADERS;
export const useTrader = (id?: string) => TRADERS.find((t) => t.id === id);
