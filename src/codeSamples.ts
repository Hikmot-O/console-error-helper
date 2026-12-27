import type { FollowUpId, TaskId } from "./studyConfig.ts";

type CodeSample = {
  code: string;
  // Where it crashes, using the line numbers in the code above.
  location: string;
};

// The code shown to participants, the same in both modes.
export const codeSamples: Record<TaskId, CodeSample> = {
  // Copied from Shop.tsx, so update it if the real code changes.
  "error-1": {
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
  "follow-up-1": {
    code: `const cities = ["Lagos", "Accra", "Nairobi"];
const labels = [];

for (let i = 0; i <= cities.length; i++) {
  labels.push(cities[i].toUpperCase());
}`,
    location: "(line 5)",
  },
  // Copied from NewArrivals.tsx, so update it if the real code changes.
  "error-2": {
    code: `const response = {
  total: 3,
  items: ["Adapter", "Water bottle", "Eye mask"],
};

function showNewItems() {
  const items = response;
  setNewItems(items.map((item) => item.toUpperCase()).join(", "));
}`,
    location: "at showNewItems (line 8)",
  },
  "follow-up-2": {
    code: `const team = {
  name: "Design",
  members: ["Ada", "Tunde", "Zainab"],
};
const initials = [];

team.forEach((member) => {
  initials.push(member[0]);
});`,
    location: "(line 7)",
  },
};

// Follow-up code is only shown, not run, so its error message is written here.
export const followUpMessages: Record<FollowUpId, string> = {
  "follow-up-1":
    "Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase')",
  "follow-up-2": "Uncaught TypeError: team.forEach is not a function",
};
