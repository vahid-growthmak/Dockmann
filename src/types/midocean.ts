// Type definitions for the SOLO midocean REST API feeds (Products 2.0, Pricelist 2.0, Stock 2.0).
// Field names follow midocean's published JSON schema; adjust once you see a real response.

export interface MidoceanDigitalAsset {
  url: string;
  url_type?: string; // e.g. "image"
  type?: string; // e.g. "item_picture_front"
  subtype?: string;
}

export interface MidoceanVariant {
  variant_id: string;
  sku: string;
  color_description?: string;
  color_group?: string;
  pms_color?: string;
  category_level1?: string;
  category_level2?: string;
  category_level3?: string;
  digital_assets?: MidoceanDigitalAsset[];
}

export interface MidoceanProduct {
  master_code: string;
  master_id?: string;
  product_name: string;
  category_code?: string;
  brand?: string;
  product_class?: string;
  dimensions?: string;
  long_description?: string;
  short_description?: string;
  material?: string;
  printable?: string;
  variants?: MidoceanVariant[];
}

export interface MidoceanPrice {
  sku: string;
  price: string;
  currency?: string;
  valid_until?: string;
}

export interface MidoceanStock {
  sku: string;
  qty: number;
}
