import type { SaleMode, SlipStatus } from '@/types/sale';
import type { ProductCategory } from '@/types/product';

export interface ChipOption<T extends string> {
  label: string;
  value: T;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  dry: 'Thực phẩm khô',
  drink: 'Đồ uống',
  home: 'Gia dụng',
};

export const CATEGORY_OPTIONS: ChipOption<ProductCategory | 'all'>[] = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Thực phẩm khô', value: 'dry' },
  { label: 'Đồ uống', value: 'drink' },
  { label: 'Gia dụng', value: 'home' },
];

export const SALE_MODE_OPTIONS: ChipOption<SaleMode>[] = [
  { label: 'Tại quầy (0đ phí)', value: 'counter' },
  { label: 'Đóng gói', value: 'pack' },
  { label: 'Giao hàng', value: 'delivery' },
];

export const STATUS_STEPS: { key: SlipStatus; label: string }[] = [
  { key: 'pending', label: 'Chờ xử lý' },
  { key: 'packing', label: 'Đang đóng gói' },
  { key: 'done', label: 'Hoàn tất' },
];
