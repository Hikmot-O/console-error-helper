import { useEffect, useState } from "react";

type LastError = {
  message: string;
  // When the first error appeared. Clicking the button again doesn't reset it.
  startedAt: number;
};

// Returns the most recent uncaught error, or null if there is none.
export function useLastError() {
  const [error, setError] = useState<LastError | null>(null);

  useEffect(() => {
    function handleError(event: ErrorEvent) {
      const now = performance.now();
      setError((previous) => ({
        message: event.message,
        startedAt: previous?.startedAt ?? now,
      }));
    }

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  return error;
}
