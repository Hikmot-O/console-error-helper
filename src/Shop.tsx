import { useState } from "react";

// This shop fails on purpose for the study. Do not fix it.

type Product = {
  id: number;
  name: string;
  price: number;
};

const products: Product[] = [
  { id: 1, name: "Backpack", price: 35 },
  { id: 2, name: "Neck pillow", price: 15 },
  { id: 3, name: "Passport holder", price: 12 },
];

function Shop() {
  const [deal, setDeal] = useState("");

  function showDeal() {
    const product = products[products.length];
    setDeal(`Today's deal: ${product.name}`);
  }

  return (
    <section
      aria-labelledby="shop-heading"
      className="rounded-xl border border-ink/15 bg-white p-6"
    >
      <h2 id="shop-heading" className="text-xl font-semibold">
        Tiny Shop
      </h2>
      <ul className="mt-4 divide-y divide-ink/10">
        {products.map((product) => (
          <li key={product.id} className="flex justify-between py-3">
            <span>{product.name}</span>
            <span className="font-medium">${product.price}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={showDeal}
        className="mt-4 cursor-pointer rounded-lg bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Show today's deal
      </button>
      <p aria-live="polite" className="mt-3">
        {deal}
      </p>
    </section>
  );
}

export default Shop;
