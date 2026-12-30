import { Download, ListFilter, Search } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import StatusBadge from '@/components/status-badge';
import { formatDate } from '@/lib/dateAndTime';
import { getInitials } from '@/lib/utils';
import { useTraders } from './data';
import { STATUS } from './status';
import type { Trader, TraderStatus } from './types';

const PAGE_SIZE = 8;
const STATUSES = Object.keys(STATUS) as TraderStatus[];
const PLAN_TONE = { Yearly: 'green', Monthly: 'grey', '6 months': 'blue', 'Free trial': 'blue' } as const;
const AVATARS = [
  'bg-secondary-light text-secondary-active',
  'bg-primary-subtle text-primary-active',
  'bg-blue-50 text-blue-700',
  'bg-background-card text-text-primary',
];
const control = 'h-11 rounded-xl border border-border-strong bg-background-main text-b2-medium disabled:opacity-40';

// ₦4.82m for millions, ₦214,500 below that
const money = (n: number) => (n >= 1_000_000 ? `₦${(n / 1_000_000).toFixed(2)}m` : n ? `₦${n.toLocaleString('en-NG')}` : '₦0.00');

function lastActive(iso: string) {
  const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const days = Math.round((day(new Date()) - day(new Date(iso))) / 86_400_000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return days <= 30 ? `${days} days ago` : formatDate(iso);
}

function exportCsv(rows: Trader[]) {
  // quote every cell, and stop spreadsheets reading a cell as a formula
  const cell = (v: string | number) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  const lines = [
    ['Business', 'Owner', 'Market', 'Plan', 'Status', 'Last 30 days'],
    ...rows.map((t) => [t.business, t.owner, t.market, t.plan, STATUS[t.status].label, t.received30d]),
  ].map((row) => row.map(cell).join(','));
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }));
  link.download = 'traders.csv';
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function Traders() {
  const traders = useTraders();
  // filters live in the URL, so dashboard links like /traders?status=trial work
  const [params, setParams] = useSearchParams();
  const status = params.get('status') ?? '';
  const market = params.get('market') ?? '';
  const q = params.get('q') ?? '';
  const navigate = useNavigate();
  const tabs = ['', ...STATUSES] as const;

  const count = (s: TraderStatus) => traders.filter((t) => t.status === s).length;
  const endingSoon = traders.filter((t) => t.status === 'trial' && (t.trialDaysLeft ?? 99) <= 7).length;
  const notes = {
    active: { text: `${traders.length ? ((count('active') / traders.length) * 100).toFixed(1) : 0}% of all traders`, color: 'text-text-secondary' },
    trial: { text: `${endingSoon} end this week`, color: 'text-warning-hover' },
    ended: { text: 'Can still view, can’t sell', color: 'text-text-secondary' },
    suspended: { text: 'By an admin', color: 'text-error-base' },
  };

  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next, { replace: true });
  }

  const found = traders.filter(
    (t) =>
      (!status || t.status === status) &&
      (!market || t.market === market) &&
      `${t.business} ${t.owner} ${t.phone}`.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Number(params.get('page')) || 1));
  const rows = found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h3-bold">Traders</h1>
          <p className="text-b2-regular text-text-secondary">{traders.length} businesses on OjaHub</p>
        </div>
        <button type="button" className={`${control} flex items-center gap-2 rounded-full! px-5`} onClick={() => exportCsv(found)}>
          <Download className="size-4" aria-hidden="true" />
          Export list
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATUSES.map((s) => (
          <div key={s} className="rounded-2xl border border-border-subtle p-5">
            <p className="text-b3-regular text-text-secondary">{s === 'trial' ? 'On a free trial' : STATUS[s].label}</p>
            <p className="text-h4-bold">{count(s)}</p>
            <p className={`text-b3-regular ${notes[s].color}`}>{notes[s].text}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative mr-auto grid w-full grid-cols-5 rounded-xl bg-background-card p-1 sm:w-[32rem]">
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/5)] rounded-lg bg-background-main shadow-sm transition-transform duration-300 motion-reduce:transition-none"
            style={{ transform: `translateX(${Math.max(0, (tabs as readonly string[]).indexOf(status)) * 100}%)` }}
          />
          {tabs.map((s) => (
            <button key={s} type="button" aria-pressed={status === s} onClick={() => setFilter('status', s)}
              className={`relative h-9 text-b3-medium sm:text-b2-regular ${status === s ? 'font-bold' : 'text-text-secondary'}`}>
              {s ? STATUS[s].label : 'All'}
            </button>
          ))}
        </div>

        <label className={`${control} flex w-full items-center gap-2 px-3 sm:w-72`}>
          <Search className="size-4 shrink-0 text-icon-grey" aria-hidden="true" />
          <input type="search" aria-label="Search" placeholder="Search business, owner or phone" value={q}
            onChange={(e) => setFilter('q', e.target.value)} className="w-full bg-transparent font-normal outline-none" />
        </label>

        {/* the real select sits invisibly over the button */}
        <div className={`${control} relative flex items-center gap-2 px-4 focus-within:outline-2`}>
          <ListFilter className="size-4" aria-hidden="true" />
          {market || 'Market'}
          <select aria-label="Market" value={market} onChange={(e) => setFilter('market', e.target.value)}
            className="absolute inset-0 cursor-pointer opacity-0">
            <option value="">All markets</option>
            {[...new Set(traders.map((t) => t.market))].map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>
      </div>

      {/* one border around both the table and the pagination */}
      <div className="overflow-hidden rounded-2xl border border-border-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-b2-regular whitespace-nowrap">
            <thead className="text-b3-medium text-text-secondary">
              <tr>
                {['Business', 'Market', 'Plan', 'Status', 'Last 30 days', 'Last active'].map((h) => (
                  <th key={h} className={`p-3 ${h === 'Last 30 days' ? 'pr-8 text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id} onClick={() => navigate(`/traders/${t.id}`)} className="cursor-pointer border-t border-border-subtle hover:bg-background-card">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-xl text-b3-medium ${AVATARS[Number(t.id) % AVATARS.length]}`}>
                        {getInitials(t.business).slice(0, 2)}
                      </span>
                      <div>
                        <Link to={`/traders/${t.id}`} onClick={(e) => e.stopPropagation()} className="text-b2-medium">{t.business}</Link>
                        <p className="text-b3-regular text-text-secondary">{t.owner}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">{t.market}</td>
                  <td className="p-3"><StatusBadge tone={PLAN_TONE[t.plan]} label={t.plan} /></td>
                  <td className="p-3">
                    {t.flag ? (
                      <StatusBadge tone={t.flag === 'Under review' ? 'orange' : 'red'} label={t.flag} />
                    ) : t.status === 'trial' && t.trialDaysLeft !== undefined ? (
                      <StatusBadge tone="orange" label={`${t.trialDaysLeft} days left`} />
                    ) : (
                      <StatusBadge {...STATUS[t.status]} />
                    )}
                  </td>
                  <td className="p-3 pr-8 text-right font-bold">{money(t.received30d)}</td>
                  <td className="p-3">{lastActive(t.lastActive)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!rows.length && <p className="p-8 text-center text-text-secondary">No traders match these filters.</p>}

        <div className="flex items-center justify-end gap-3 border-t border-border-subtle px-5 py-3 text-b3-regular">
          <span className="mr-auto text-text-secondary">
            Showing {found.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{(page - 1) * PAGE_SIZE + rows.length} of {found.length}
          </span>
          <button type="button" className={`${control} h-8! px-3`} disabled={page === 1} onClick={() => setFilter('page', String(page - 1))}>Previous</button>
          <button type="button" className={`${control} h-8! px-3`} disabled={page === pages} onClick={() => setFilter('page', String(page + 1))}>Next</button>
        </div>
      </div>
    </div>
  );
}
