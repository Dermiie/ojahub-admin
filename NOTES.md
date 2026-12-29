# OjaHub Admin notes

## Done
- Admin layout (top bar) and routes
- Trader tabs, with "coming soon" for Messages and Notes
- Turn on plan dialog shell, with "Give 7 more days"

## Work split (paths are inside src/)

1. Authentication
   - Login page: features/auth/login
   - Route guards (guestLoader, adminLoader, not created yet): routes
   - Show the signed-in admin's name (hardcoded for now): components/layout/admin-header
   - Sign out (call logout endpoint, clear query cache, go to /login): components/layout/admin-header

2. Overview and search
   - Admin overview: features/overview
   - Search dialog, results, empty state, Ctrl/⌘+K: components/layout/search-dialog.tsx (new)

3. Traders directory
   - features/traders/index.tsx

4. Trader profile
   - Name, badges and action buttons: features/traders/detail/layout.tsx
   - Overview tab, including trial, suspended and plan-ended states: features/traders/detail/overview

5. Trader dialogs
   - Suspend, restore, account, turn on plan (finish it), end plan: features/traders/detail/components

6. Money and Activity
   - features/traders/detail/money
   - features/traders/detail/activity