import type { Product } from './product';

/** Một dòng trong phiếu bán đang lập. */
export type SaleItem = { product: Product; quantity: number };

/** Hình thức bán: tại quầy (miễn phí phụ phí) / đóng gói / giao tận nơi. */
export type SaleMode = 'counter' | 'pack' | 'delivery';

/** Trạng thái xử lý phiếu: Chờ xử lý -> Đang đóng gói -> Hoàn tất. */
export type SlipStatus = 'pending' | 'packing' | 'done';

/** Các giá trị suy ra (derived data) — không lưu vào state. */
export type SlipSummary = {
  units: number;
  subtotal: number;
  fee: number;
  total: number;
};

/** Phiếu chưa có mã (đang gửi). */
export type SlipDraft = {
  items: SaleItem[];
  days: number;
  mode: SaleMode;
  /** Địa chỉ / ghi chú giao hàng — chỉ bắt buộc khi mode === "delivery". */
  detail?: string;
  summary: SlipSummary;
};

/** Phiếu đã gửi thành công. */
export type SaleSlip = SlipDraft & { code: string; orderId?: string };
