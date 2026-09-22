"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { cardController } from "@/controllers/card.controller";
import type { CardUpdateFormState, GenerateCardsFormState } from "@/interfaces/card";
import { endAdminSession, requireAdmin } from "@/lib/auth";

function revalidateDashboard() {
  revalidatePath("/dashboard", "layout");
}

export async function logoutAction(): Promise<void> {
  await endAdminSession();
  redirect("/login");
}

export async function generateCardsAction(
  _previousState: GenerateCardsFormState,
  formData: FormData,
): Promise<GenerateCardsFormState> {
  await requireAdmin();

  const result = await cardController.generateCards({ count: formData.get("count") ?? "" });

  if (result.ok) {
    revalidateDashboard();
  }

  return result;
}

export async function updateCardAction(
  _previousState: CardUpdateFormState,
  formData: FormData,
): Promise<CardUpdateFormState> {
  await requireAdmin();

  const result = await cardController.updateCard({
    id: formData.get("id") ?? "",
    businessName: formData.get("businessName") ?? "",
    googleReviewUrl: formData.get("googleReviewUrl") ?? "",
  });

  if (result.ok) {
    revalidateDashboard();
  }

  return result;
}

export async function setCardStatusAction(formData: FormData): Promise<void> {
  await requireAdmin();

  await cardController.updateCardStatus({
    id: formData.get("id"),
    status: formData.get("status"),
  });

  revalidateDashboard();
}

export async function markQrCreatedAction(formData: FormData): Promise<void> {
  await requireAdmin();

  await cardController.markQrCreated({ id: formData.get("id") });

  revalidateDashboard();
}
