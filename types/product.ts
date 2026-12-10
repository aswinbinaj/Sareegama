export type FilterCategory =
  | "all"
  | "zari-accents"
  | "contrast-colours"
  | "favourites";

export type ProductCategoryTag = "zari-accents" | "contrast-colours";

export interface SareeProduct {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  collectionCategory: string;
  filterCategories: ProductCategoryTag[];
  priceInr: number;
  fabric: string;
  weaveOrigin: string;
  lengthDetails: string;
  blouseDetails: string;
  careInstructions: string;
  description: string;
  craftNotes: string[];
  modelNote: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  blouseStitching: "Unstitched blouse piece" | "Custom blouse consultation";
}
