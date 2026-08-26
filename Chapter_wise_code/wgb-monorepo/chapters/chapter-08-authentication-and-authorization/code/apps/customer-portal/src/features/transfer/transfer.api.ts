export interface TransferRequest {
  fromAccountId: string;
  toAccountNumber: string;
  amountInMinorUnits: number;
}

export interface TransferResult {
  confirmationId: string;
}

/**
 * No real money-movement backend exists yet in this repo (and never will
 * in sample data - transfers aren't part of Chapter 7's read-oriented BFF
 * scope). This always mock-submits. The point of this chapter is the form
 * architecture and validation, not a wire transfer engine.
 */
export async function submitTransfer(request: TransferRequest): Promise<TransferResult> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { confirmationId: `conf_${request.fromAccountId}_${Date.now()}` };
}
