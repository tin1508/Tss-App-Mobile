import { useCallback, useEffect, useState } from 'react';
import type { Product } from '@/types/product';
import { fetchProducts } from '../services/productService';

export type ProductsState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; products: Product[] };

/**
 * Custom hook tải danh sách sản phẩm (FR-01).
 * Cleanup đặt cờ `cancelled` và huỷ AbortController để kết quả trễ
 * không ghi đè dữ liệu mới (Problem Solving 2.5).
 */
export function useProducts(initialSimulateError = false) {
  const [state, setState] = useState<ProductsState>({ status: 'loading' });
  const [simulateError, setSimulateError] = useState(initialSimulateError);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setState({ status: 'loading' });

    fetchProducts(simulateError, controller.signal)
      .then((products) => {
        if (!cancelled) {
          setState({ status: 'success', products });
        }
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message = error instanceof Error ? error.message : 'Đã có lỗi xảy ra.';
        setState({ status: 'error', message });
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [attempt, simulateError]);

  const reload = useCallback((nextSimulateError = false) => {
    setSimulateError(nextSimulateError);
    setAttempt((value) => value + 1);
  }, []);

  const updateProductPrice = useCallback((productId: string, newPrice: number) => {
    setState((prev) => {
      if (prev.status !== 'success') return prev;
      return {
        status: 'success',
        products: prev.products.map((p) =>
          p.id === productId ? { ...p, price: newPrice } : p
        ),
      };
    });
  }, []);

  return { state, simulateError, reload, updateProductPrice };
}
