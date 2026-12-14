import { Product } from './product';

export type OrderPurpose = 'pickup' | 'wholesale' | 'delivery';

export type OrderStatus = 'pending' | 'packing' | 'completed';

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface OrderSummary {
  totalUnits: number;
  subtotal: number;
  serviceFee: number;
  total: number;
}

export interface OrderSlip {
  code: string;
  items: OrderItem[];
  days: number; // 1..7 (BR-05)
  purpose: OrderPurpose;
  detail?: string;
  summary: OrderSummary;
}