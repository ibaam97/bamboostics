import rawProducts from "./products.json";
import type { Product } from "./types";

export type { Product, ProductImage, ProductSize, ProductStatus } from "./types";
export { PRODUCT_IMAGE_WIDTH, PRODUCT_IMAGE_HEIGHT } from "./types";

export const products: Product[] = rawProducts as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products
    .filter((product) => product.featured)
    .sort((a, b) => {
      if (a.status === b.status) return 0;
      return a.status === "available" ? -1 : 1;
    });
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
