# OjaHub Admin notes

## Done
- Admin layout (top bar) and routes
- Traders directory: sliding status filter, search, Market, export, pagination
- Trader header: status badges and action buttons with icons
- Trader tabs with sliding underline
- Trader overview: normal, trial, suspended, plan-ended and turned-on-by-hand states
- Phone "verified" label on the overview
- Money tab (with payment filters) and Activity tab
- Dialogs (screens only): suspend, restore, account, turn on plan, end plan
- Account dialog: verified badge, last sign-in time and device, icons
- Restore dialog: trader summary (name, suspension date, reason, days ago)
- Messages and Notes tabs: "coming soon"

All trader screens use **sample data**.

## Teammate (paths are inside src/)
1. Authentication
   - Login page: features/auth/login
   - Route guards (guestLoader, adminLoader): routes
   - Signed-in admin's name and sign out: components/layout/admin-header

2. Admin overview and search (confirm who takes search)
   - Overview: features/overview
   - "Needs you": use the first version
   - Search dialog and Ctrl/⌘+K: components/layout/search-dialog.tsx
   - Dashboard links to the directory, e.g. /traders?status=trial
   - Reuse status-badge.tsx and stat-card.tsx from components/

## TeamLead, when the APIs are ready
- Replace the sample data in features/traders: data.ts, details.ts, money-activity.ts
- Connect the dialog actions, including "Give 7 more days"
- Add loading, error and success states
- Move directory search, filters, pagination and totals to the API if the backend handles them

## To send the backend team
- types.ts, data.ts, details.ts, money-activity.ts
- Confirm field names, statuses, suspend reasons and payment methods
- Fields needed include: last active, trial days left, phone verified, last sign-in

## Not built yet
- Add note and Read message buttons
- "Worth a call" tip on the trial overview
- Month-on-month change under "Received last 30 days"
<!-- - Shorten the overview amount (₦4,820,000 to ₦4.82m) to match the design -->
- Mobile designs (none provided)

## Questions for design/backend
- Suspended trader: "Restore trader" (current) or "Turn on plan"?
- Is there a /verify step for admin login?
- Are Add note, WhatsApp (built) and Read message in this release?