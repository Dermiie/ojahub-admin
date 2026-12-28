import { createBrowserRouter } from 'react-router';
import ErrorBoundary from '@/components/provider/error-boundary';
import LoadErrorBoundary from '@/components/provider/load-error-boundary';

// Pages load only when opened (lazy), the same way as the trader app.
// Guards (guestLoader / adminLoader) are added in task 5.
const router = createBrowserRouter([
  {
    ErrorBoundary,
    children: [
      {
        path: 'login',
        lazy: async () => {
          const { default: Component } = await import('@/features/auth/login');
          return { Component };
        },
      },
      {
        ErrorBoundary: LoadErrorBoundary,
        children: [
          {
            index: true,
            lazy: async () => {
              const { default: Component } =
                await import('@/features/overview');
              return { Component };
            },
          },
        ],
      },
    ],
  },
]);

export default router;
