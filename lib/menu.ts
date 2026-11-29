export const categories = ["starters", "mains", "grill", "desserts", "drinks"] as const;
export type Category = (typeof categories)[number];

export type MenuItem = {
  id: string;
  category: Category;
  price: number; // EGP, mock data
  vegetarian?: boolean;
  popular?: boolean;
};

export const menuItems: MenuItem[] = [
  { id: "hummus", category: "starters", price: 95, vegetarian: true },
  { id: "baba", category: "starters", price: 105, vegetarian: true },
  { id: "fattoush", category: "starters", price: 110, vegetarian: true },
  { id: "kibbeh", category: "starters", price: 140 },
  { id: "molokhia", category: "mains", price: 210, popular: true },
  { id: "kofta", category: "mains", price: 260 },
  { id: "freekeh", category: "mains", price: 230 },
  { id: "moussaka", category: "mains", price: 190, vegetarian: true },
  { id: "mixedgrill", category: "grill", price: 420, popular: true },
  { id: "shish", category: "grill", price: 340 },
  { id: "seabream", category: "grill", price: 380 },
  { id: "lambchops", category: "grill", price: 460 },
  { id: "kunafa", category: "desserts", price: 120, popular: true },
  { id: "baklava", category: "desserts", price: 100, vegetarian: true },
  { id: "oumali", category: "desserts", price: 110, vegetarian: true },
  { id: "mint", category: "drinks", price: 55, vegetarian: true },
  { id: "karkade", category: "drinks", price: 50, vegetarian: true },
  { id: "coffee", category: "drinks", price: 45, vegetarian: true },
  { id: "tea", category: "drinks", price: 35, vegetarian: true },
];
