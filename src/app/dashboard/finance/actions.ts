"use server";

import { revalidatePath } from "next/cache";

import { financeController } from "@/controllers/finance.controller";
import type { TransactionFormState } from "@/interfaces/finance";
import { requireAdmin } from "@/lib/auth";

export async function createTransactionAction(
  _previousState: TransactionFormState,
  formData: FormData,
): Promise<TransactionFormState> {
  await requireAdmin();

  const result = await financeController.createTransaction({
    title: formData.get("title") ?? "",
    type: formData.get("type") ?? "",
    amount: formData.get("amount") ?? "",
    note: formData.get("note") ?? "",
    occurredAt: formData.get("occurredAt") ?? "",
  });

  if (result.ok) {
    revalidatePath("/dashboard/finance");
  }

  return result;
}

export async function deleteTransactionAction(formData: FormData): Promise<void> {
  await requireAdmin();

  await financeController.deleteTransaction({ id: formData.get("id") });

  revalidatePath("/dashboard/finance");
}
