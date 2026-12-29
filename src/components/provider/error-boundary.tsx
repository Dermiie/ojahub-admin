import { isRouteErrorResponse, useRouteError } from 'react-router';

// inLayout: the screen sits under the admin header, so it must not be full height
export default function ErrorBoundary({ inLayout = false }) {
  const error = useRouteError();
  const height = inLayout ? 'min-h-[60vh]' : 'min-h-dvh';

  if (isRouteErrorResponse(error)) {
    return (
      <div className={`flex flex-col items-center justify-center ${height} gap-2 text-center px-4`}>
        <h1 className="text-4xl font-bold">{error.status}</h1>
        <p className="text-muted-foreground">{error.statusText}</p>
        {error.data && (
          <p className="text-sm text-muted-foreground max-w-md">{error.data}</p>
        )}
        <a href="/" className="text-sm underline mt-4">
          Go home
        </a>
      </div>
    );
  }

  if (error instanceof Error) {
    return (
      <div className={`flex flex-col items-center justify-center ${height} gap-2 text-center px-4`}>
        <h1 className="text-2xl font-bold">Unexpected Error</h1>
        <p className="text-muted-foreground">{error.message}</p>
        <a href="/" className="text-sm underline mt-4">
          Go home
        </a>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center ${height} gap-2 text-center px-4`}>
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <a href="/" className="text-sm underline mt-4">
        Go home
      </a>
    </div>
  );
}
