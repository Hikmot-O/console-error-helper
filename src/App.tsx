import { useState } from "react";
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


function App() {
  const [deal, setDeal] = useState("");
  
  function showDeal() {
    // Deliberate bug for the study: do not fix.
    const product = products[products.length];
    setDeal(`Today's deal: ${product.name}`);
  }
  return (
    <main>
      <h1>Tiny Shop</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name}: ${product.price}
          </li>
        ))}
      </ul>
      <button type="button" onClick={showDeal}>
        Show today's deal
      </button>
      <p>{deal}</p>
    </main>
  );
}

export default App;
