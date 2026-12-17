export type ProductCategoryTag =
  | "mangalgiri-patt"
  | "maheswari-silkcotton"
  | "gadwal-sico"
  | "pure-soft-silk"
  | "puremix-kanchipuram"
  | "budget-mangalgiris"
  | "mul-cotton-120"
  | "chanderi-silk";

export type FilterCategory = "all" | ProductCategoryTag | "favourites";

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
