import { Link, useParams } from 'react-router';
import StatCard from '@/components/stat-card';
import { useTrader } from '../../data';
import { useTraderDetails } from '../../details';
import { formatDate } from '@/lib/dateAndTime';
import EndPlanDialog from '../components/end-plan-dialog';

const card = 'rounded-2xl border border-border-subtle p-5';
const money = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-3">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 border-b border-border-subtle py-3 text-b2-regular last:border-0">
          <dt className="text-text-secondary">{label}</dt>
          <dd className="text-right text-b2-medium break-all">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Banner({ tone, title, text }: { tone: string; title: string; text: string }) {
  return (
    <div className={`flex-1 rounded-2xl p-4 text-b2-regular ${tone}`}>
      <p className="font-bold">{title}</p>
      <p>{text}</p>
    </div>
  );
}

export default function TraderOverview() {
  const { traderId = '' } = useParams();
  const trader = useTrader(traderId);
  const info = useTraderDetails(traderId);
  if (!trader) return null; // the layout shows "not found"

  const { trial, suspension } = info;
  const received = money.format(trader.received30d);
  const firstName = trader.owner.split(' ')[0];

  return (
    <div className="space-y-6">
      {suspension && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-error-subtle p-2">
          <Banner tone="text-error-base" title={`Suspended since ${formatDate(suspension.since)} · ${suspension.reason}`} text={`Suspended by ${suspension.by}`} />
          <a
            href={`https://wa.me/234${trader.phone.replace(/\D/g, '').slice(1)}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border-strong bg-background-main px-5 py-3 text-b2-medium"
          >
            WhatsApp {firstName}
          </a>
        </div>
      )}
      {trader.status === 'ended' && (
        <Banner tone="bg-warning-subtle" title="Plan ended" text={`${firstName} can sign in and see records, but can’t create invoices, record sales or move stock. Customers can still pay invoices sent before the plan ended.`} />
      )}
      {trader.manual && (
        <Banner tone="bg-primary-subtle text-primary-active" title="Plan turned on by hand" text="It runs to its end date. After that they renew in the app like any other trader." />
      )}

      {trial ? (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
            <StatCard label="Invoices sent" value={info.invoices} note={info.invoicesNote} />
            <StatCard label="Received" value={received} />
            <StatCard label="Customers added" value={info.customers} />
            <StatCard label="Products added" value={trial.products} />
          </div>
          <div className="rounded-2xl bg-header p-5 text-text-inverse">
            <p className="text-b3-regular">Free trial</p>
            <p className="text-h4-bold">Day {trial.day} of {trial.length} · ends {trial.ends}</p>
            <progress aria-label="Trial progress" value={trial.day} max={trial.length} className="my-3 h-2 w-full accent-amber-400" />
            <p className="text-b3-regular">{trial.note}</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Received last 30 days" value={received} note={suspension && 'Payments paused while suspended'} />
          <StatCard label="Verified automatically" value={`${info.verifiedPercent}%`} note={`${100 - info.verifiedPercent}% recorded by hand (cash, POS)`} />
          <StatCard label="Invoices sent" value={info.invoices} note={info.invoicesNote} />
          <StatCard label="Customers" value={info.customers} note={`${info.owedToThem} owed to them`} />
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={card}>
          <h2 className="text-h5-bold">Owner and business</h2>
          <Rows rows={[['Owner', trader.owner], ['Phone', info.phoneVerified ? `${trader.phone} · verified` : trader.phone], ['Email', trader.email], ['Business type', info.businessType], ['Locations', info.locations]]} />
        </section>
        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="text-h5-bold">Plan</h2>
            {trader.manual && <EndPlanDialog name={trader.business} />}
          </div>
          <Rows rows={info.plan} />
        </section>
      </div>

      <section className={`${card} overflow-x-auto`}>
        <div className="flex items-center justify-between">
          <h2 className="text-h5-bold">Recent activity</h2>
          <Link to="activity" className="rounded-xl bg-background-card px-4 py-2 text-b2-medium">See all</Link>
        </div>
        <table className="mt-3 w-full text-left text-b2-regular">
          <thead className="text-b3-medium text-text-secondary">
            <tr><th className="py-2">When</th><th>What happened</th><th className="text-right">Amount</th></tr>
          </thead>
          <tbody>
            {info.activity.map((a) => (
              <tr key={a.when + a.what} className="border-t border-border-subtle">
                <td className="py-3 pr-4 whitespace-nowrap">{a.when}</td>
                <td>{a.what}</td>
                <td className="pl-4 text-right">{a.amount ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
