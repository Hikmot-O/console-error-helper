import type { ReactNode } from "react";
import Button from "./Button.tsx";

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
      <Button type="button" onClick={onClick} className="mt-4">
        {buttonLabel}
      </Button>
      <p aria-live="polite" className="mt-3">
        {result}
      </p>
    </section>
  );
}

export default ShopCard;
