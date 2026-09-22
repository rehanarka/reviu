"use server";

import { cardController } from "@/controllers/card.controller";
import type { ActivateCardFormState } from "@/interfaces/card";

export async function activateCardAction(
  _previousState: ActivateCardFormState,
  formData: FormData,
): Promise<ActivateCardFormState> {
  return cardController.activate({
    cardCode: formData.get("cardCode") ?? "",
    activationToken: formData.get("activationToken") ?? "",
    businessName: formData.get("businessName") ?? "",
    googleReviewUrl: formData.get("googleReviewUrl") ?? "",
  });
}
