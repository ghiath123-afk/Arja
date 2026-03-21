export type Product = {
  id: string;
  name: string;
  color: string;
  colorName: string;
  price: number;
  category: "cap" | "bag";
  bgGradient: string;
  accentColor: string;
};

export const CAPS: Product[] = [
  {
    id: "cap-white",
    name: "Classic Snapback",
    color: "#F5F5F5",
    colorName: "White",
    price: 55,
    category: "cap",
    bgGradient: "linear-gradient(145deg, #e8e8e8 0%, #f5f5f5 100%)",
    accentColor: "#6B21A8",
  },
  {
    id: "cap-black",
    name: "Midnight Cap",
    color: "#1a1a1a",
    colorName: "Black",
    price: 55,
    category: "cap",
    bgGradient: "linear-gradient(145deg, #111111 0%, #2a2a2a 100%)",
    accentColor: "#FFD700",
  },
  {
    id: "cap-navy",
    name: "Navy Cruiser",
    color: "#1a2a4a",
    colorName: "Navy",
    price: 55,
    category: "cap",
    bgGradient: "linear-gradient(145deg, #0d1a33 0%, #1a2f55 100%)",
    accentColor: "#FFD700",
  },
  {
    id: "cap-purple",
    name: "Royal Modu",
    color: "#6B21A8",
    colorName: "Purple",
    price: 65,
    category: "cap",
    bgGradient: "linear-gradient(145deg, #4c1d95 0%, #7c3aed 100%)",
    accentColor: "#FFD700",
  },
  {
    id: "cap-yellow",
    name: "Golden Hour",
    color: "#FFD700",
    colorName: "Yellow",
    price: 65,
    category: "cap",
    bgGradient: "linear-gradient(145deg, #e6b800 0%, #FFD700 100%)",
    accentColor: "#1a1a1a",
  },
  {
    id: "cap-gray",
    name: "Stone Cold",
    color: "#888888",
    colorName: "Gray",
    price: 55,
    category: "cap",
    bgGradient: "linear-gradient(145deg, #555555 0%, #999999 100%)",
    accentColor: "#FFD700",
  },
  {
    id: "cap-cream",
    name: "Sand Drift",
    color: "#E8DCC8",
    colorName: "Cream",
    price: 55,
    category: "cap",
    bgGradient: "linear-gradient(145deg, #d4c5a0 0%, #e8dcc8 100%)",
    accentColor: "#6B21A8",
  },
  {
    id: "cap-olive",
    name: "Forest Cap",
    color: "#4a5d23",
    colorName: "Olive",
    price: 55,
    category: "cap",
    bgGradient: "linear-gradient(145deg, #3a4a1c 0%, #5c7030 100%)",
    accentColor: "#FFD700",
  },
];

export const BAGS: Product[] = [
  {
    id: "bag-white",
    name: "Patch Pack White",
    color: "#F5F5F5",
    colorName: "White",
    price: 89,
    category: "bag",
    bgGradient: "linear-gradient(145deg, #e0e0e0 0%, #f8f8f8 100%)",
    accentColor: "#6B21A8",
  },
  {
    id: "bag-black",
    name: "Patch Pack Black",
    color: "#1a1a1a",
    colorName: "Black",
    price: 89,
    category: "bag",
    bgGradient: "linear-gradient(145deg, #0a0a0a 0%, #2a2a2a 100%)",
    accentColor: "#FFD700",
  },
  {
    id: "bag-navy",
    name: "Patch Pack Navy",
    color: "#1a2a4a",
    colorName: "Navy",
    price: 89,
    category: "bag",
    bgGradient: "linear-gradient(145deg, #0d1a33 0%, #1e3a6a 100%)",
    accentColor: "#FFD700",
  },
  {
    id: "bag-purple",
    name: "Modu Statement",
    color: "#6B21A8",
    colorName: "Purple",
    price: 99,
    category: "bag",
    bgGradient: "linear-gradient(145deg, #4c1d95 0%, #8b2fd4 100%)",
    accentColor: "#FFD700",
  },
];

export const PATCH_COLORS = [
  { name: "Gold", color: "#FFD700", text: "#0f0e1a" },
  { name: "Purple", color: "#6B21A8", text: "#ffffff" },
  { name: "White", color: "#F5F5F5", text: "#0f0e1a" },
  { name: "Black", color: "#1a1a1a", text: "#FFD700" },
  { name: "Red", color: "#dc2626", text: "#ffffff" },
  { name: "Blue", color: "#2563eb", text: "#ffffff" },
  { name: "Green", color: "#16a34a", text: "#ffffff" },
  { name: "Holographic", color: "linear-gradient(135deg, #ff6ec7, #FFD700, #00d4ff)", text: "#0f0e1a" },
];
