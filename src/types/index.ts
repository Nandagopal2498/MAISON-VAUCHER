export type StrapType =
  | "Alligator Leather"
  | "Steel Bracelet"
  | "Vulcanized Rubber";

export type GenderType = "Men's" | "Unisex";

export interface WatchSpecifications {
  caseSize: string;
  caseMaterial: string;
  movement: string;
  waterResistance: string;
  strap: string;
  dialColor: string;
  warranty: string;
}

export interface ProductReview {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  reference: string | null;
  price: number;
  oldPrice?: number;
  images: [string, string, string];
  gender: GenderType;
  caseSize: number;
  strap: StrapType;
  inStock: boolean;
  stock: number;
  popularity: number;
  addedAt: string;
  rating: number;
  reviewCount: number;
  description: string;
  specs: WatchSpecifications;
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}
