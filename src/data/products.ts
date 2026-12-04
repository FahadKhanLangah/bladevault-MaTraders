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
    id: "handmade-kingdom-key-replica-sword",
    name: "Handmade Kingdom Key Replica Sword",
    category: "katanas",
    price: 60.76,
    originalPrice: 124.09,
    rating: 4.8,
    reviews: 175,
    image: "/images/handmade.png",
    imagePosition: "68% 30%",
  },
  {
    id: "axes",
    name: "Thranduil Sword",
    category: "fantasy",
    price: 71.05,
    originalPrice: 145.59,
    rating: 4.9,
    reviews: 120,
    image: "/images/thranduil.png",
    imagePosition: "center 70%",
  },
  {
    id: "she-raa-inspired-sword",
    name: "She Raa Inspired Sword 2026 movie",
    category: "axes",
    price: 61.99,
    originalPrice: 124.09,
    rating: 4.9,
    reviews: 86,
    image: "/images/sheraa.png",
    imagePosition: "center 40%",
  },
  {
    id: "enchanted",
    name: "Enchanted Wizard Sword Replica, Magical Fantasy Sword",
    category: "swords",
    price: 59.99,
    originalPrice: 120.09,
    rating: 4.7,
    reviews: 61,
    image: "/images/enchanted.png",
    imagePosition: "center 45%",
  },
  {
    id: "handmade-medieval-arming-sword",
    name: "Handmade Medieval Arming Sword",
    category: "fantasy",
    price: 120.25,
    originalPrice: 205.59,
    rating: 4.8,
    reviews: 72,
    image: "/images/handmad.png",
    imagePosition: "center 55%",
  },
  {
    id: "dragon-katana",
    name: "Dragon Ball Z Future Trunks Sword Replica",
    category: "katanas",
    price: 75.59,
    originalPrice: 125.99,
    rating: 5,
    reviews: 41,
    image: "/images/cat-fantasy.jpg",
    imagePosition: "center 55%",
  },
  {
    id: "medieval-longsword",
    name: "Alucard Sword Replica – Castlevania",
    category: "swords",
    price: 45.59,
    originalPrice: 95.99,
    rating: 4.6,
    reviews: 118,
    image: "/images/p-longsword.jpg",
    imagePosition: "center 60%",
  },
  {
    id: "fantasy-axe",
    name: "Handmade Medieval Arming Sword",
    category: "axes",
    price: 95.99,
    originalPrice: 165.5,
    rating: 4.5,
    reviews: 54,
    image: "/images/p-fantasy-axe.jpg",
    imagePosition: "center 45%",
  },
];

export function formatUsd(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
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
