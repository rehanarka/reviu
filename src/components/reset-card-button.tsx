"use client";

import { useRef } from "react";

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
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={() => dialogRef.current?.showModal()}
      >
        {label}
      </Button>

      <dialog
        ref={dialogRef}
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-line bg-paper p-6 text-ink backdrop:bg-ink/40"
      >
        <h2 className="font-display text-lg">Reset {code}?</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          This clears the business name and the review URL, and puts the card back to inactive. The
          card itself, its code, its QR, and its activation token all stay, so it can be claimed
          again later.
        </p>

        <form
          action={action}
          onSubmit={() => dialogRef.current?.close()}
          className="mt-5 flex items-center justify-end gap-2"
        >
          <input type="hidden" name="id" value={cardId} />
          <Button type="button" variant="ghost" size="sm" onClick={() => dialogRef.current?.close()}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Reset card
          </Button>
        </form>
      </dialog>
    </>
  );
}
