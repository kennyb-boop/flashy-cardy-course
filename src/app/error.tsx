"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const isClerkKeyError =
    error.message?.includes("Publishable key not valid") ||
    error.message?.includes("publishable key");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background text-foreground">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        {isClerkKeyError ? (
          <>
            <p className="text-muted-foreground">
              Clerk publishable key is missing or invalid. Update your env and
              restart the dev server.
            </p>
            <ul className="text-left text-sm text-muted-foreground list-disc list-inside space-y-1">
              <li>
                Open{" "}
                <a
                  href="https://dashboard.clerk.com/last-active?path=api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-foreground"
                >
                  Clerk Dashboard → API Keys
                </a>
              </li>
              <li>
                Copy the <strong>Publishable key</strong> into{" "}
                <code className="bg-muted px-1 rounded">.env</code> or{" "}
                <code className="bg-muted px-1 rounded">.env.local</code> as{" "}
                <code className="bg-muted px-1 rounded text-xs">
                  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=&quot;pk_test_...&quot;
                </code>
              </li>
              <li>Restart: stop the server (Ctrl+C) and run <code className="bg-muted px-1 rounded">npm run dev</code></li>
            </ul>
          </>
        ) : (
          <p className="text-muted-foreground">{error.message}</p>
        )}
        <button
          type="button"
          onClick={reset}
          className="mt-4 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
