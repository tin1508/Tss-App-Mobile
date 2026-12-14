import type { ImageSourcePropType } from 'react-native';

export type ProductCategory = 'dry' | 'drink' | 'home';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  unit: string;
  description: string;
  image: ImageSourcePropType | { uri: string };
  sku?: string;
  barcode?: string;
  packaging?: string[];
}
