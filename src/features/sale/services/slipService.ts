import type { SaleSlip, SlipDraft } from '@/types/sale';
import { validateSlip } from '../utils/slipRules';

const MOCK_LATENCY_MS = 900;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createMockCode(): string {
  return `PB-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export async function submitSlip(
  draft: SlipDraft,
  simulateError: boolean
): Promise<SaleSlip> {
  await delay(MOCK_LATENCY_MS);

  const error = validateSlip(draft.items, draft.mode, draft.detail ?? '');
  if (error !== null) {
    throw new Error(error);
  }

  if (simulateError) {
    throw new Error('Gửi phiếu thất bại (giả lập lỗi). Vui lòng thử lại.');
  }

  return {
    ...draft,
    detail: draft.detail?.trim() || undefined,
    code: createMockCode(),
  };
}
