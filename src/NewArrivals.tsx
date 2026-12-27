import { useState } from "react";
import ShopCard from "./ShopCard.tsx";

// This shop fails on purpose for the study. Do not fix it.

const response = {
  total: 3,
  items: ["Adapter", "Water bottle", "Eye mask"],
};

function NewArrivals() {
  const [newItems, setNewItems] = useState("");

  function showNewItems() {
    const items = response;
    // Never returns here. Using items twice stops the build from replacing it
    // with response, which would change the error message.
    if (!items) return;
    // @ts-expect-error -- this shop fails on purpose for the study
    setNewItems(items.map((item) => item.toUpperCase()).join(", "));
  }

  return (
    <ShopCard
      buttonLabel="Show new arrivals"
      onClick={showNewItems}
      result={newItems}
    />
  );
}

export default NewArrivals;
