type CodePanelProps = {
  code: string;
};

function CodePanel({ code }: CodePanelProps) {
  return (
    <section
      aria-labelledby="code-heading"
      className="rounded-xl bg-console p-6 text-white"
    >
      <h2 id="code-heading" className="text-sm font-medium">
        Code
      </h2>
      <pre className="mt-3 font-mono text-sm leading-6">
        {code.split("\n").map((line, index) => (
          <code key={index} className="flex gap-4">
            <span
              aria-hidden="true"
              className="w-5 shrink-0 text-right text-white/60 select-none"
            >
              {index + 1}
            </span>
            {/* Long lines wrap, so no code is hidden on small screens. */}
            <span className="min-w-0 wrap-anywhere whitespace-pre-wrap">
              {line}
            </span>
          </code>
        ))}
      </pre>
    </section>
  );
}

export default CodePanel;
