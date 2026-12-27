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
      <pre
        tabIndex={0}
        role="group"
        aria-labelledby="code-heading"
        className="mt-3 overflow-x-auto font-mono text-sm leading-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        {code.split("\n").map((line, index) => (
          <code key={index} className="block">
            <span
              aria-hidden="true"
              className="mr-4 inline-block w-5 text-right text-white/60 select-none"
            >
              {index + 1}
            </span>
            {line}
          </code>
        ))}
      </pre>
    </section>
  );
}

export default CodePanel;
