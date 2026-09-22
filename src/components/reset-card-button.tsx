"use client";

import { Button } from "@/components/button";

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
    <form action={action}>
      <input type="hidden" name="id" value={cardId} />
      <Button
        type="submit"
        variant={variant}
        size={size}
        onClick={(event) => {
          const confirmed = window.confirm(
            `Reset ${code}? This clears the business name and the review URL, and puts the card back to inactive. The card itself, its code, and its QR stay.`,
          );

          if (!confirmed) {
            event.preventDefault();
          }
        }}
      >
        {label}
      </Button>
    </form>
  );
}
