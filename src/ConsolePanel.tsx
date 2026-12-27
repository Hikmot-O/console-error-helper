type ConsolePanelProps = {
  message: string;
  location: string;
};

function ConsolePanel({ message, location }: ConsolePanelProps) {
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
          <div className="text-console-error">
            <p>{message}</p>
            <p className="pl-4">{location}</p>
          </div>
        ) : (
          <p className="text-white/70">No errors yet.</p>
        )}
      </div>
    </section>
  );
}

export default ConsolePanel;
