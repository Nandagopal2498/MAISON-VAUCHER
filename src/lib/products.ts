import { Product } from "@/types";

export interface ProductFilterCriteria {
  brands: string[];
  minPrice?: number;
  maxPrice: number;
  straps: string[];
  gender: "all" | "Men's" | "Unisex";
  caseSizes: string[]; // "34-39" | "40+"
  movements: string[]; // "Quartz" | "Chronograph" | "Solar"
  dialColors: string[]; // "Black" | "Green" | "Blue" | "Silver/White" | "MOP/Gold" | "Red"
  inStockOnly: boolean;
}

export type ProductSortOption =
  | "popular"
  | "in-stock"
  | "best-sellers"
  | "newest"
  | "price-asc"
  | "price-desc";

export function getDiscount(price: number, oldPrice?: number): number | null {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function matchesMovement(movement: string, selected: string[]): boolean {
  const m = movement.toLowerCase();
  return selected.some((group) => {
    if (group === "Chronograph") return m.includes("chronograph");
    if (group === "Solar") return m.includes("solar");
    if (group === "Quartz") return m.includes("quartz") && !m.includes("chronograph");
    return false;
  });
}

function matchesDialColor(dial: string, selected: string[]): boolean {
  const d = dial.toLowerCase();
  return selected.some((group) => {
    if (group === "Black") return d.includes("black") || d.includes("noir");
    if (group === "Green") return d.includes("green") || d.includes("emerald") || d.includes("teal");
    if (group === "Blue") return d.includes("blue") || d.includes("navy");
    if (group === "Silver/White") return d.includes("silver") || d.includes("white");
    if (group === "MOP/Gold") return d.includes("mother") || d.includes("champagne");
    if (group === "Red") return d.includes("crimson") || d.includes("ruby") || d.includes("burgundy");
    return false;
  });
}

export function filterProducts(
  list: Product[],
  filters: ProductFilterCriteria,
  query: string
): Product[] {
  const q = query.trim().toLowerCase();

  return list.filter((p) => {
    if (q) {
      const matches =
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.reference ? p.reference.toLowerCase().includes(q) : false);
      if (!matches) return false;
    }

    if (
      filters.brands.length > 0 &&
      !filters.brands.some((b) => b.toLowerCase() === p.brand.toLowerCase())
    ) {
      return false;
    }

    if (filters.minPrice && p.price < filters.minPrice) {
      return false;
    }

    if (p.price > filters.maxPrice) {
      return false;
    }

    if (filters.straps.length > 0 && !filters.straps.includes(p.strap)) {
      return false;
    }

    if (filters.gender !== "all" && p.gender !== filters.gender) {
      return false;
    }

    if (filters.caseSizes.length > 0) {
      const matchesSize = filters.caseSizes.some((group) => {
        if (group === "34-39") return p.caseSize >= 34 && p.caseSize <= 39;
        if (group === "40+") return p.caseSize >= 40;
        return false;
      });
      if (!matchesSize) return false;
    }

    if (
      filters.movements.length > 0 &&
      !matchesMovement(p.specs.movement, filters.movements)
    ) {
      return false;
    }

    if (
      filters.dialColors.length > 0 &&
      !matchesDialColor(p.specs.dialColor, filters.dialColors)
    ) {
      return false;
    }

    if (filters.inStockOnly && !p.inStock) {
      return false;
    }

    return true;
  });
}

export function sortProducts(
  list: Product[],
  sort: ProductSortOption
): Product[] {
  return [...list].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "best-sellers") return b.reviewCount - a.reviewCount;
    if (sort === "newest") {
      return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
    }
    // Popular & In-Stock First: keep in-stock items ahead of out-of-stock
    if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
    return a.popularity - b.popularity;
  });
}

export function paginateProducts(
  list: Product[],
  page: number,
  perPage: number
) {
  const totalItems = list.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (safePage - 1) * perPage;
  const items = list.slice(startIdx, startIdx + perPage);

  return {
    items,
    currentPage: safePage,
    totalPages,
    totalItems,
    showingStart: totalItems === 0 ? 0 : startIdx + 1,
    showingEnd: Math.min(startIdx + perPage, totalItems),
  };
}

export function getRelatedProducts(
  allProducts: Product[],
  current: Product,
  count = 4
): Product[] {
  const others = allProducts.filter((p) => p.id !== current.id);
  const sameBrand = others.filter((p) => p.brand === current.brand);
  const differentBrand = others
    .filter((p) => p.brand !== current.brand)
    .sort(
      (a, b) =>
        Math.abs(a.price - current.price) - Math.abs(b.price - current.price)
    );

  return [...sameBrand, ...differentBrand].slice(0, count);
}
