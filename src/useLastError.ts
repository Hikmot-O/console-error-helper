import { useEffect, useState } from "react";

// Returns the message of the most recent uncaught error, or "" if there is none.
export function useLastError() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    function handleError(event: ErrorEvent) {
      setMessage(event.message);
    }

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  return message;
}
