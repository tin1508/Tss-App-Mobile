import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Product } from '@/types/product';
import type { SaleItem, SaleMode, SaleSlip, SlipSummary } from '@/types/sale';
import { submitSlip } from './services/slipService';
import {
  addUnit,
  calculateSlipSummary,
  clampDays,
  decrementUnit,
} from './utils/slipRules';

interface SaleContextValue {
  items: SaleItem[];
  days: number;
  mode: SaleMode;
  detail: string;
  summary: SlipSummary;
  submittedSlip: SaleSlip | null;
  submitting: boolean;
  submitError: string | null;
  priceOverrides: Record<string, number>;
  addItem: (product: Product) => string | undefined;
  removeItemUnit: (productId: string) => void;
  setDays: (nextDays: number) => void;
  setMode: (mode: SaleMode) => void;
  setDetail: (detail: string) => void;
  updatePrice: (productId: string, newPrice: number) => void;
  submit: (simulateError?: boolean) => Promise<boolean>;
  clearSubmitError: () => void;
}

const SaleContext = createContext<SaleContextValue | null>(null);

export function SaleProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<SaleItem[]>([]);
  const [days, setDaysState] = useState<number>(1);
  const [mode, setMode] = useState<SaleMode>('counter');
  const [detail, setDetail] = useState<string>('');
  const [submittedSlip, setSubmittedSlip] = useState<SaleSlip | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [priceOverrides, setPriceOverrides] = useState<Record<string, number>>({});

  const summary = useMemo(
    () => calculateSlipSummary(items, days, mode),
    [items, days, mode]
  );

  const addItem = useCallback(
    (product: Product): string | undefined => {
      const effectivePrice = priceOverrides[product.id] ?? product.price;
      const normalizedProduct =
        effectivePrice === product.price ? product : { ...product, price: effectivePrice };

      let blockedReason: string | undefined;
      setItems((prev) => {
        const result = addUnit(prev, normalizedProduct);
        blockedReason = result.reason;
        return result.items;
      });
      return blockedReason;
    },
    [priceOverrides]
  );

  const removeItemUnit = useCallback((productId: string) => {
    setItems((prev) => decrementUnit(prev, productId));
  }, []);

  const setDays = useCallback((nextDays: number) => {
    setDaysState(clampDays(nextDays));
  }, []);

  const updatePrice = useCallback((productId: string, newPrice: number) => {
    setPriceOverrides((prev) => ({ ...prev, [productId]: newPrice }));
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, product: { ...item.product, price: newPrice } }
          : item
      )
    );
  }, []);

  const submit = useCallback(
    async (simulateError = false): Promise<boolean> => {
      if (submitting) return false;
      setSubmitting(true);
      setSubmitError(null);
      try {
        const slip = await submitSlip(
          { items, days, mode, detail, summary },
          simulateError
        );
        setSubmittedSlip(slip);
        setItems([]);
        setDaysState(1);
        setMode('counter');
        setDetail('');
        return true;
      } catch (err: unknown) {
        setSubmitError(err instanceof Error ? err.message : 'Gửi phiếu thất bại.');
        return false;
      } finally {
        setSubmitting(false);
      }
    },
    [submitting, items, days, mode, detail, summary]
  );

  const clearSubmitError = useCallback(() => setSubmitError(null), []);

  return (
    <SaleContext.Provider
      value={{
        items,
        days,
        mode,
        detail,
        summary,
        submittedSlip,
        submitting,
        submitError,
        priceOverrides,
        addItem,
        removeItemUnit,
        setDays,
        setMode,
        setDetail,
        updatePrice,
        submit,
        clearSubmitError,
      }}
    >
      {children}
    </SaleContext.Provider>
  );
}

export function useSale(): SaleContextValue {
  const ctx = useContext(SaleContext);
  if (!ctx) {
    throw new Error('useSale must be used inside SaleProvider');
  }
  return ctx;
}
