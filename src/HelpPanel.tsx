import TextWithCode from "./TextWithCode.tsx";

type HelpPanelProps = {
  points: string[];
};

function HelpPanel({ points }: HelpPanelProps) {
  return (
    <section
      aria-labelledby="help-heading"
      className="rounded-xl border border-ink/15 bg-white p-6"
    >
      <h2 id="help-heading" className="text-xl font-semibold">
        Help
      </h2>
      <ol className="mt-4 list-decimal space-y-4 pl-5 marker:font-semibold marker:text-brand">
        {points.map((point) => (
          <li key={point} className="pl-1">
            <TextWithCode text={point} />
          </li>
        ))}
      </ol>
    </section>
  );
}

export default HelpPanel;
