"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { Button } from "@/components/button";

const WIDTHS = {
  sm: "w-[min(92vw,22rem)]",
  md: "w-[min(92vw,30rem)]",
} as const;

const noop = () => {};

const ModalContext = createContext<(() => void) | null>(null);

/** Closes the enclosing `<Modal>`. A no-op when the caller is not inside one. */
export function useModalClose(): () => void {
  return useContext(ModalContext) ?? noop;
}

type TriggerVariant = "primary" | "secondary" | "accent" | "ghost";

type ModalProps = {
  /** Trigger button label. */
  label: string;
  title: string;
  description?: string;
  children: ReactNode;
  triggerVariant?: TriggerVariant;
  triggerSize?: "sm" | "md";
  width?: keyof typeof WIDTHS;
};

/**
 * A reusable button + popup built on the native `<dialog>` element. The trigger
 * opens a modal that closes on the ✕ button, a backdrop click, or Escape.
 * Content is mounted only while open, so any form state resets each time.
 */
export function Modal({
  label,
  title,
  description,
  children,
  triggerVariant = "secondary",
  triggerSize = "sm",
  width = "md",
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && open && !dialog.open) {
      dialog.showModal();
    }
  }, [open]);

  return (
    <>
      <Button type="button" variant={triggerVariant} size={triggerSize} onClick={() => setOpen(true)}>
        {label}
      </Button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            close();
          }
        }}
        className={`m-auto rounded-2xl border border-line bg-white p-6 text-ink backdrop:bg-ink/40 ${WIDTHS[width]}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg text-primary">{title}</h2>
            {description ? (
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{description}</p>
            ) : null}
          </div>
          <Button type="button" variant="ghost" size="sm" aria-label="Close" onClick={close}>
            ✕
          </Button>
        </div>

        {open ? (
          <div className="mt-5">
            <ModalContext.Provider value={close}>{children}</ModalContext.Provider>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
