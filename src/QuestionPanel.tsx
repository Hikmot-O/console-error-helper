function QuestionPanel() {
  return (
    <section className="rounded-xl border border-ink/15 bg-white p-6">
      <h2 className="text-xl font-semibold">
        <label htmlFor="answer">What caused the error?</label>
      </h2>
      <textarea
        id="answer"
        rows={4}
        className="mt-4 block w-full rounded-lg border border-ink/60 p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />
    </section>
  );
}

export default QuestionPanel;
