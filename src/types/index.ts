export type ProductCategory = 'radio' | 'blende' | 'kabel' | 'lautsprecher';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  images: string[];
  sku: string;
  compatibility?: string[];
}

export interface Bundle {
  id: string;
  name: string;
  products: Product[];
  totalPrice: number;
  bundlePrice: number;
  generatedImage?: string;
  ebayTitle?: string;
  ebayDescription?: string;
}

export interface EbayListing {
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  condition: string;
  shippingOptions: string[];
}
