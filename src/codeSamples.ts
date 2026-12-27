import type { ErrorId } from "./studyConfig.ts";

// The code shown to participants, the same in both modes. It is a copy without
// the "deliberate bug" comment, so update it if the real code changes.
type CodeSample = {
  code: string;
  // Where it crashes, using the line numbers in the code above.
  location: string;
};

export const codeSamples: Record<ErrorId, CodeSample> = {
  // Copied from Shop.tsx
  "undefined-property": {
    code: `const products = [
  { id: 1, name: "Backpack", price: 35 },
  { id: 2, name: "Neck pillow", price: 15 },
  { id: 3, name: "Passport holder", price: 12 },
];

function showDeal() {
  const product = products[products.length];
  setDeal(\`Today's deal: \${product.name}\`);
}`,
    location: "at showDeal (line 9)",
  },
};
