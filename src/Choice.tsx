import type { ComponentProps } from "react";

// A radio button or checkbox with its label, shown as a clickable card.
function Choice({ children, ...props }: ComponentProps<"input">) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-ink/15 p-3 has-checked:border-brand has-checked:bg-brand/5">
      <input
        {...props}
        className="mt-1 size-4 shrink-0 accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />
      {children}
    </label>
  );
}

export default Choice;
