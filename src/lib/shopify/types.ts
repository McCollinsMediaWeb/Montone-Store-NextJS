export type StoreMode = 'home' | 'trade';

export interface MoneyV2 {
  amount: string;
  currencyCode: string;
}

export interface ProductImage {
  url: string;
  altText: string | null;
  width?: number;
  height?: number;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  sku: string;
  availableForSale: boolean;
  price: MoneyV2;
  compareAtPrice: MoneyV2 | null;
  selectedOptions: SelectedOption[];
  image: ProductImage | null;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  vendor: string;
  tags: string[];
  availableForSale: boolean;
  images: ProductImage[];
  options: ProductOption[];
  variants: ProductVariant[];
  priceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  compareAtPriceRange?: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  /** Derived storefront metadata */
  categoryKey: string;
  brandKey: string;
  productType: string;
  origin: string | null;
  sizeLabel: string;
  shelfLife: string;
  dose: number;
  doseUnit: string;
  unitAmount: number | null;
  packNoun: string;
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ProductImage | null;
  products: Product[];
}

export interface CartLine {
  id: string;
  quantity: number;
  cost: {
    totalAmount: MoneyV2;
    amountPerQuantity?: MoneyV2;
    compareAtAmountPerQuantity?: MoneyV2 | null;
  };
  merchandise: {
    id: string;
    title: string;
    sku: string;
    availableForSale: boolean;
    selectedOptions: SelectedOption[];
    price: MoneyV2;
    compareAtPrice: MoneyV2 | null;
    image: ProductImage | null;
    product: {
      id: string;
      handle: string;
      title: string;
    };
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: MoneyV2;
    totalAmount: MoneyV2;
    totalTaxAmount: MoneyV2 | null;
  };
  lines: CartLine[];
}

export interface QuoteItem {
  id: string;
  handle: string;
  title: string;
  sku: string;
  packLabel: string;
  imageUrl: string;
  cases: number;
}

export interface Recipe {
  h: string;
  blog: string;
  cat: string;
  t: string;
  pub: string;
  img: string;
  html: string;
}
