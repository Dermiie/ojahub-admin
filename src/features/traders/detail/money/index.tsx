import { useState } from 'react';
import { useParams } from 'react-router';
import StatCard from '@/components/stat-card';
import StatusBadge from '@/components/status-badge';
import { useTrader } from '../../data';
import { PAYMENTS, PLAN_PAYMENTS, type Payment } from '../../money-activity';
import InfoCard from '../components/info-card';

const FILTERS = [['all', 'All'], ['verified', 'Verified'], ['recorded', 'Recorded'], ['review', 'Needs review']] as const;
const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`;
const short = (n: number) => (n >= 1_000_000 ? `₦${(n / 1_000_000).toFixed(2)}m` : naira(n));

function Status({ payment }: { payment: Payment }) {
  if (payment.status === 'verified') return <StatusBadge tone="green" label="Verified" />;
  if (payment.status === 'recorded') return <StatusBadge tone="grey" label="Recorded by trader" />;
  return <StatusBadge tone="orange" label={payment.shortBy ? `Short by ${naira(payment.shortBy)}` : 'Needs review'} />;
}

export default function TraderMoney() {
  const trader = useTrader(useParams().traderId);
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>('all');
  if (!trader) return null;

  const received = trader.received30d;
  const confirmed = Math.round(received * 0.96);
  const payments = received ? PAYMENTS : [];
  const review = payments.filter((p) => p.status === 'review');
  const rows = payments.filter((p) => filter === 'all' || p.status === filter);
  const index = FILTERS.findIndex(([key]) => key === filter);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Received last 30 days" value={short(received)} note="Paid straight into their bank" />
        <StatCard label="Confirmed by Paystack" value={short(confirmed)} note="Transfers and cards · 96%" noteClass="text-primary-base" />
        <StatCard label="Recorded by the trader" value={short(received - confirmed)} note="Cash and POS · not checked by OjaHub" />
        <StatCard label="Needs review" value={review.length} note={review[0] && `${naira(review[0].amount)} short payment`} noteClass="text-warning-hover" />
      </div>

      <section className="overflow-hidden rounded-2xl border border-border-subtle">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <h2 className="text-h5-bold">Payments</h2>
          <div className="relative grid w-full grid-cols-4 rounded-xl bg-background-card p-1 sm:w-96">
            <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-lg bg-background-main shadow-sm transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `translateX(${index * 100}%)` }} />
            {FILTERS.map(([key, label]) => (
              <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}
                className={`relative h-9 text-b3-medium sm:text-b2-regular ${filter === key ? 'font-bold' : 'text-text-secondary'}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-b2-regular whitespace-nowrap">
            <thead className="text-b3-medium text-text-secondary">
              <tr>
                {['Reference', 'Customer', 'Method', 'Status', 'Amount', 'When'].map((h) => (
                  <th key={h} className={`p-3 ${h === 'Amount' ? 'pr-8 text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.reference} className="border-t border-border-subtle">
                  <td className="p-3">{p.reference}</td>
                  <td className="p-3">{p.customer}</td>
                  <td className="p-3">{p.method}</td>
                  <td className="p-3"><Status payment={p} /></td>
                  <td className="p-3 pr-8 text-right font-bold">{naira(p.amount)}</td>
                  <td className="p-3">{p.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!rows.length && <p className="p-8 text-center text-text-secondary">No payments to show.</p>}
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <InfoCard title="Receiving account" rows={[
          ['Receiving bank account', `Access Bank •••• 6789 · ${trader.owner.toUpperCase()}`],
          ['Last changed', '3 Nov 2026 · confirmed with SMS code'],
          ['Paid into it, last 30 days', short(received)],
          ['Does OjaHub hold this money?', 'No · customers pay them directly'],
        ]} />
        <InfoCard title="Plan payments" rows={PLAN_PAYMENTS} />
      </div>
    </div>
  );
}
