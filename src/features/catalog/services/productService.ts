import type { Product } from '@/types/product';
import { PRODUCTS } from '../data/products';

const MOCK_LATENCY_MS = 700;

function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    const onAbort = () => {
      clearTimeout(timer);
      reject(new Error('Yêu cầu đã bị hủy.'));
    };

    if (signal?.aborted) {
      onAbort();
      return;
    }
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export async function fetchProducts(
  simulateError: boolean,
  signal?: AbortSignal
): Promise<Product[]> {
  await delay(MOCK_LATENCY_MS, signal);
  if (simulateError) {
    throw new Error('Không thể tải danh sách sản phẩm. Vui lòng thử lại.');
  }
  return PRODUCTS.map((product) => ({ ...product }));
}
