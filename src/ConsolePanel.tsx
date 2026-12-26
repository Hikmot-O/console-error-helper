import { useEffect, useState } from "react";

function ConsolePanel() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    function handleError(event: ErrorEvent) {
      setMessage(event.message);
    }

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  return (
    <section
      aria-labelledby="console-heading"
      className="rounded-xl bg-console p-6 text-white"
    >
      <h2 id="console-heading" className="text-sm font-medium">
        Console
      </h2>
      <div aria-live="polite" className="mt-3 font-mono text-sm wrap-anywhere">
        {message ? (
          <p className="text-console-error">{message}</p>
        ) : (
          <p className="text-white/70">No errors yet.</p>
        )}
      </div>
    </section>
  );
}

export default ConsolePanel;
