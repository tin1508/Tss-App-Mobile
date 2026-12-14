import { useEffect, useState } from 'react';
import type { SlipStatus } from '@/types/sale';

/**
 * Custom hook tự động chuyển trạng thái phiếu bằng timer có cleanup (FR-10, BR-09).
 */
export function useSlipStatus(active: boolean, orderCode?: string): SlipStatus {
  const [status, setStatus] = useState<SlipStatus>('pending');

  useEffect(() => {
    if (!active) return;
    setStatus('pending');

    const intervalId = setInterval(() => {
      setStatus((prev) => {
        if (prev === 'pending') return 'packing';
        if (prev === 'packing') return 'done';
        return prev;
      });
    }, 2000);

    return () => {
      clearInterval(intervalId);
    };
  }, [active, orderCode]);

  return status;
}
