export const menuCategories = [
  "coffee",
  "tea",
  "cold-drinks",
  "food",
] as const;

export type MenuCategory = (typeof menuCategories)[number];

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image?: string;
  imageAlt?: string;
  dietaryNotes?: string[];
  featured?: boolean;
};
