import type { ReactNode } from "react";

type ShopCardProps = {
  buttonLabel: string;
  onClick: () => void;
  result: string;
  children?: ReactNode;
};

function ShopCard({ buttonLabel, onClick, result, children }: ShopCardProps) {
  return (
    <section
      aria-labelledby="shop-heading"
      className="rounded-xl border border-ink/15 bg-white p-6"
    >
      <h2 id="shop-heading" className="text-xl font-semibold">
        Tiny Shop
      </h2>
      {children}
      <button
        type="button"
        onClick={onClick}
        className="mt-4 cursor-pointer rounded-lg bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {buttonLabel}
      </button>
      <p aria-live="polite" className="mt-3">
        {result}
      </p>
    </section>
  );
}

export default ShopCard;
