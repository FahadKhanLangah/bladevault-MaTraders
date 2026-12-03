export type CategoryId = "swords" | "axes" | "katanas" | "fantasy";

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  imagePosition: string;
  blend?: "multiply";
};

export type Category = {
  id: CategoryId;
  name: string;
  image: string;
  imagePosition: string;
};

export const categories: Category[] = [
  {
    id: "swords",
    name: "Swords",
    image: "/images/cat-swords.jpg",
    imagePosition: "center 42%",
  },
  {
    id: "axes",
    name: "Axes",
    image: "/images/cat-axes.jpg",
    imagePosition: "center 70%",
  },
  {
    id: "katanas",
    name: "Katanas",
    image: "/images/cat-katanas.jpg",
    imagePosition: "center 42%",
  },
  {
    id: "fantasy",
    name: "Fantasy Swords",
    image: "/images/p-dragon.jpg",
    imagePosition: "center 40%",
  },
];

export const products: Product[] = [
  {
    id: "samurai-katana",
    name: "Samurai Katana",
    category: "katanas",
    price: 25999,
    originalPrice: 32499,
    rating: 4.8,
    reviews: 175,
    image: "/images/hero-samurai.jpg",
    imagePosition: "68% 30%",
  },
  {
    id: "viking-battle-axe",
    name: "Viking Battle Axe",
    category: "axes",
    price: 18999,
    originalPrice: 22499,
    rating: 4.9,
    reviews: 86,
    image: "/images/p-axe.jpg",
    imagePosition: "center 40%",
  },
  {
    id: "knight-sword",
    name: "Knight Sword",
    category: "swords",
    price: 29999,
    originalPrice: 39999,
    rating: 4.7,
    reviews: 61,
    image: "/images/p-gold-red.jpg",
    imagePosition: "center 45%",
  },
  {
    id: "dual-blades",
    name: "Dual Blades",
    category: "fantasy",
    price: 21999,
    originalPrice: 26999,
    rating: 4.8,
    reviews: 72,
    image: "/images/p-katana.jpg",
    imagePosition: "center 55%",
  },
  {
    id: "dragon-katana",
    name: "Dragon Katana",
    category: "katanas",
    price: 34999,
    originalPrice: 42999,
    rating: 5,
    reviews: 41,
    image: "/images/cat-fantasy.jpg",
    imagePosition: "center 55%",
  },
  {
    id: "medieval-longsword",
    name: "Medieval Longsword",
    category: "swords",
    price: 27999,
    originalPrice: 34999,
    rating: 4.6,
    reviews: 118,
    image: "/images/p-longsword.jpg",
    imagePosition: "center 60%",
  },
  {
    id: "fantasy-axe",
    name: "Fantasy Axe",
    category: "axes",
    price: 23999,
    originalPrice: 29999,
    rating: 4.5,
    reviews: 54,
    image: "/images/p-fantasy-axe.jpg",
    imagePosition: "center 45%",
  },
  {
    id: "damascus-sword",
    name: "Damascus Sword",
    category: "swords",
    price: 41999,
    originalPrice: 52999,
    rating: 4.9,
    reviews: 33,
    image: "/images/p-damascus.jpg",
    imagePosition: "center",
    blend: "multiply",
  },
];

export function formatPkr(value: number) {
  return `Rs. ${value.toLocaleString("en-PK")}`;
}

export function discountPercent(product: Product) {
  return Math.round((1 - product.price / product.originalPrice) * 100);
}

export const categoryLabel: Record<CategoryId, string> = {
  swords: "Swords",
  axes: "Axes",
  katanas: "Katanas",
  fantasy: "Fantasy Swords",
};
