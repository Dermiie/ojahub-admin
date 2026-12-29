import { LayoutGrid, LogOut, Search, Store } from 'lucide-react';
import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';

const NAV = [
  { to: '/', label: 'Overview', icon: LayoutGrid, end: true },
  // no `end`: stays highlighted on a trader's pages too
  { to: '/traders', label: 'Traders', icon: Store, end: false },
];

const focus = 'focus-visible:outline-2 focus-visible:outline-white';

export default function AdminHeader() {
  // TODO (task 5): use the signed-in admin from adminLoader
  const admin = { name: 'Tolu Adebayo', role: 'Founder', initials: 'TA' };

  return (
    <header className="bg-header text-text-inverse">
      <div className="mx-auto flex min-h-18 max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-8 xl:px-0">
        <div className="flex items-center gap-3">
          <img src="/ojahub-icon.svg" alt="" className="size-8" />
          <span className="text-h5-bold">Ojahub</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-b4-medium">Admin</span>
        </div>

        <nav aria-label="Main" className="flex gap-2 lg:border-l lg:border-white/15 lg:pl-6">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex h-10 items-center gap-2 rounded-xl px-4 text-b2-medium',
                  focus,
                  isActive ? 'bg-primary-light text-header' : 'hover:bg-white/10',
                )
              }
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          {/* TODO: open the trader search dialog on click and on Ctrl/⌘ + K */}
          <button
            type="button"
            aria-label="Search traders"
            className={cn('flex h-10 items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3 text-b2-regular text-text-secondary-inverse lg:w-90', focus)}
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="hidden truncate lg:block">Search traders by name, phone or email</span>
            <kbd className="ml-auto hidden rounded bg-white/10 px-2 text-b4-medium lg:block">⌘K</kbd>
          </button>

          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-primary-light text-b3-medium text-header">
              {admin.initials}
            </span>
            <div className="hidden sm:block">
              <p className="text-b2-medium">{admin.name}</p>
              <p className="text-b3-regular text-text-secondary-inverse">{admin.role}</p>
            </div>
          </div>

          {/* TODO: call the logout endpoint, clear the query cache, go to /login */}
          <button type="button" aria-label="Sign out" className={cn('rounded-lg p-2 hover:bg-white/10', focus)}>
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
