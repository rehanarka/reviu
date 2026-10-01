"use client";

import { Button } from "@/components/button";
import { Modal, useModalClose } from "@/components/modal";

function DeleteConfirmForm({
  transactionId,
  title,
  action,
}: {
  transactionId: string;
  title: string;
  action: (formData: FormData) => Promise<void>;
}) {
  const close = useModalClose();

  return (
    <>
      <p className="text-sm leading-relaxed text-ink-soft">
        &ldquo;{title}&rdquo; will be removed from your records. This can&apos;t be undone.
      </p>

      <form action={action} onSubmit={close} className="mt-5 flex items-center justify-end gap-2">
        <input type="hidden" name="id" value={transactionId} />
        <Button type="submit" variant="primary" size="sm">
          Delete
        </Button>
      </form>
    </>
  );
}

export function DeleteTransactionButton({
  transactionId,
  title,
  action,
}: {
  transactionId: string;
  title: string;
  action: (formData: FormData) => Promise<void>;
}) {
  return (
    <Modal label="Delete" title="Delete this entry?" width="sm">
      <DeleteConfirmForm transactionId={transactionId} title={title} action={action} />
    </Modal>
  );
}
