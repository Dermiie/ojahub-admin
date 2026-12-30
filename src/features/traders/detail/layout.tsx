import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router';
import StatusBadge from '@/components/status-badge';
import { formatDate } from '@/lib/dateAndTime';
import { cn, getInitials } from '@/lib/utils';
import { useTrader } from '../data';
import { STATUS } from '../status';
import { useTraderDetails } from '../details';
import TurnOnPlanDialog from './components/turn-on-plan-dialog';
import AccountDialog from './components/account-dialog';
import RestoreDialog from './components/restore-dialog';
import SuspendDialog from './components/suspend-dialog';

// Paths are relative to /traders/:traderId
const TABS = [
  { to: '.', label: 'Overview', end: true },
  { to: 'money', label: 'Money', end: false },
  { to: 'activity', label: 'Activity', end: false },
  { to: 'messages', label: 'Messages', end: false },
  { to: 'notes', label: 'Notes', end: false },
];

export default function TraderLayout() {
  const { traderId } = useParams();
  const trader = useTrader(traderId);
  const info = useTraderDetails(traderId ?? '');
  const { pathname } = useLocation();
  // the overview tab has no path of its own, so "not found" means overview
  const activeTab = Math.max(0, TABS.findIndex((t) => pathname.endsWith(`/${t.to}`)));

  if (!trader) {
    return (
      <p className="py-16 text-center">
        Trader not found. <Link to="/traders" className="underline">Back to traders</Link>
      </p>
    );
  }
  const { business: name, status } = trader;

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-b2-medium">
        <Link to="/traders" className="flex items-center gap-1 rounded-lg bg-primary-subtle px-2 py-1.5 text-primary-active">
          <ChevronLeft className="size-4" aria-hidden="true" />
          Traders
        </Link>
        <ChevronRight className="size-4 text-text-tertiary" aria-hidden="true" />
        <span aria-current="page">{name}</span>
      </nav>

      <div className="flex flex-wrap items-center gap-4">
        <span aria-hidden="true" className="grid size-16 place-items-center rounded-2xl bg-secondary-light text-h5-bold text-secondary-active">
          {getInitials(name).slice(0, 2)}
        </span>
        <div className="mr-auto">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-h3-bold">{name}</h1>
            <StatusBadge {...STATUS[status]} />
            <StatusBadge tone="grey" label={trader.manual ? `${trader.plan} · turned on by hand` : trader.plan} />
          </div>
          <p className="text-b2-regular text-text-secondary">
            {trader.market}. On OjaHub since {formatDate(trader.joined)}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <AccountDialog name={name} email={trader.email} phone={trader.phone} verified lastSignIn={info.lastSignIn} />
          {(status === 'trial' || status === 'ended') && <TurnOnPlanDialog name={name} onTrial={status === 'trial'} />}
          {status === 'suspended' && <RestoreDialog name={name} plan={trader.plan} owner={trader.owner} since={info.suspension?.since} reason={info.suspension?.reason} />}
          {status === 'active' && <SuspendDialog name={name} />}
        </div>
      </div>

      <div className="border-b border-border-subtle">
        <nav aria-label="Trader sections" className="relative grid w-full grid-cols-5 sm:w-[34rem]">
          {TABS.map(({ to, label, end }) => (
            <NavLink
              key={label}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn('py-3 text-center text-b3-medium sm:text-b1-medium', isActive ? 'text-text-primary' : 'text-text-secondary')
              }
            >
              {label}
            </NavLink>
          ))}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-0.5 w-1/5 bg-primary-base transition-transform duration-300 motion-reduce:transition-none"
            style={{ transform: `translateX(${activeTab * 100}%)` }}
          />
        </nav>
      </div>

      <Outlet />
    </div>
  );
}
