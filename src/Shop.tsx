import { useState } from "react";
import ShopCard from "./ShopCard.tsx";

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
    <ShopCard buttonLabel="Show today's deal" onClick={showDeal} result={deal}>
      <ul className="mt-4 divide-y divide-ink/10">
        {products.map((product) => (
          <li key={product.id} className="flex justify-between py-3">
            <span>{product.name}</span>
            <span className="font-medium">${product.price}</span>
          </li>
        ))}
      </ul>
    </ShopCard>
  );
}

export default Shop;
