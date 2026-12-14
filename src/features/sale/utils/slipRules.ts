import type { Product } from '@/types/product';
import type { SaleItem, SaleMode, SlipSummary } from '@/types/sale';

export const MAX_PER_PRODUCT = 2;
export const MAX_SLIP_UNITS = 4;
export const MIN_DAYS = 1;
export const MAX_DAYS = 7;
export const SERVICE_FEE_PER_UNIT_PER_DAY = 5000;
export const MIN_DELIVERY_DETAIL_LENGTH = 10;

export function getTotalUnits(items: SaleItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getItemQuantity(items: SaleItem[], productId: string): number {
  return items.find((item) => item.product.id === productId)?.quantity ?? 0;
}

export function canAddProduct(
  items: SaleItem[],
  product: Product
): { allowed: boolean; reason?: string } {
  if (product.stock <= 0) {
    return { allowed: false, reason: 'Hết hàng — không thể thêm vào phiếu.' };
  }

  const currentQty = getItemQuantity(items, product.id);
  if (currentQty >= MAX_PER_PRODUCT) {
    return {
      allowed: false,
      reason: `Mỗi loại chỉ được chọn tối đa ${MAX_PER_PRODUCT} sản phẩm.`,
    };
  }

  if (currentQty >= product.stock) {
    return {
      allowed: false,
      reason: `Chỉ còn ${product.stock} sản phẩm trong kho.`,
    };
  }

  if (getTotalUnits(items) >= MAX_SLIP_UNITS) {
    return {
      allowed: false,
      reason: `Mỗi phiếu chỉ được chọn tối đa ${MAX_SLIP_UNITS} sản phẩm.`,
    };
  }

  return { allowed: true };
}

export function addUnit(
  items: SaleItem[],
  product: Product
): { items: SaleItem[]; reason?: string } {
  const check = canAddProduct(items, product);
  if (!check.allowed) {
    return { items, reason: check.reason };
  }

  const exists = items.some((item) => item.product.id === product.id);
  if (!exists) {
    return { items: [...items, { product, quantity: 1 }] };
  }

  return {
    items: items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ),
  };
}

export function decrementUnit(items: SaleItem[], productId: string): SaleItem[] {
  return items
    .map((item) =>
      item.product.id === productId
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function clampDays(days: number): number {
  return Math.max(MIN_DAYS, Math.min(MAX_DAYS, days));
}

export function calculateSlipSummary(
  items: SaleItem[],
  days: number,
  mode: SaleMode
): SlipSummary {
  const units = getTotalUnits(items);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const fee = mode === 'counter' ? 0 : units * days * SERVICE_FEE_PER_UNIT_PER_DAY;

  return {
    units,
    subtotal,
    fee,
    total: subtotal + fee,
  };
}

export function validateDetail(mode: SaleMode, detail: string): string | null {
  if (mode === 'delivery' && detail.trim().length < MIN_DELIVERY_DETAIL_LENGTH) {
    return `Địa chỉ/ghi chú giao hàng phải có ít nhất ${MIN_DELIVERY_DETAIL_LENGTH} ký tự.`;
  }
  return null;
}

export function validateSlip(
  items: SaleItem[],
  mode: SaleMode,
  detail: string
): string | null {
  if (items.length === 0) {
    return 'Phiếu đang trống. Vui lòng chọn sản phẩm.';
  }
  return validateDetail(mode, detail);
}
