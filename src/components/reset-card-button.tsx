"use client";

import { Button } from "@/components/button";
import { Modal, useModalClose } from "@/components/modal";

function ResetConfirmForm({
  cardId,
  action,
}: {
  cardId: string;
  action: (formData: FormData) => Promise<void>;
}) {
  const close = useModalClose();

  return (
    <form action={action} onSubmit={close} className="flex items-center justify-end gap-2">
      <input type="hidden" name="id" value={cardId} />
      <Button type="submit" variant="primary" size="sm">
        Reset card
      </Button>
    </form>
  );
}

export function ResetCardButton({
  cardId,
  code,
  action,
  label = "Reset",
  size = "sm",
  variant = "ghost",
}: {
  cardId: string;
  code: string;
  action: (formData: FormData) => Promise<void>;
  label?: string;
  size?: "sm" | "md";
  variant?: "ghost" | "secondary";
}) {
  return (
    <Modal
      label={label}
      title={`Reset ${code}?`}
      description="This clears the business name and the review URL, and puts the card back to inactive. The card itself, its code, its QR, and its activation token all stay, so it can be claimed again later."
      triggerVariant={variant}
      triggerSize={size}
      width="sm"
    >
      <ResetConfirmForm cardId={cardId} action={action} />
    </Modal>
  );
}
