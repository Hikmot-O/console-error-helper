import type { ComponentProps } from "react";

function Button({ className = "", ...props }: ComponentProps<"button">) {
  return (
    <button
      {...props}
      className={`cursor-pointer rounded-lg bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-ink/70 ${className}`}
    />
  );
}

export default Button;
