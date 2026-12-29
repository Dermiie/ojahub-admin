import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, NavLink, Outlet, useParams } from 'react-router';
import { cn } from '@/lib/utils';
import TurnOnPlanDialog from './components/turn-on-plan-dialog';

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

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-b2-medium">
        <Link to="/traders" className="flex items-center gap-1 rounded-lg bg-primary-subtle px-2 py-1.5 text-primary-active">
          <ChevronLeft className="size-4" aria-hidden="true" />
          Traders
        </Link>
        <ChevronRight className="size-4 text-text-tertiary" aria-hidden="true" />
        {/* TODO: business name */}
        <span aria-current="page">{traderId}</span>
      </nav>

      {/* TODO: avatar, status badges and the other action buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-h3-bold">Trader {traderId}</h1>
        {/* TODO: show by trader status, and pass onTrial from the trader data */}
        <TurnOnPlanDialog onTrial />
      </div>

      <nav aria-label="Trader sections" className="flex gap-2 overflow-x-auto border-b border-border-subtle">
        {TABS.map(({ to, label, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                '-mb-px border-b-2 px-3.5 py-3 text-b1-medium',
                isActive ? 'border-primary-base text-text-primary' : 'border-transparent text-text-secondary',
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </div>
  );
}
