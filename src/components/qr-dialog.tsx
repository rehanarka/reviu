"use client";

import Image from "next/image";
import { useRef } from "react";

import { Button, buttonStyles } from "@/components/button";

export function QrDialog({ cardId, code }: { cardId: string; code: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = `/api/cards/${cardId}/qr`;

  return (
    <>
      <Button type="button" variant="secondary" size="sm" onClick={() => dialogRef.current?.showModal()}>
        View QR
      </Button>

      <dialog
        ref={dialogRef}
        className="m-auto w-[min(92vw,22rem)] rounded-2xl border border-line bg-paper p-6 text-ink backdrop:bg-ink/40"
      >
        <h2 className="font-display text-lg">{code}</h2>
        <p className="mt-1 text-xs text-ink-soft">
          Encodes a link on your domain. Scanning it redirects to the card&apos;s destination.
        </p>

        <div className="mt-4 flex justify-center rounded-xl border border-line bg-white p-3">
          <Image
            src={src}
            alt={`QR code for ${code}`}
            width={240}
            height={240}
            unoptimized
            className="size-56"
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <a href={src} download={`${code}.png`} className={buttonStyles({ variant: "primary", size: "sm" })}>
            Download PNG
          </a>
          <Button type="button" variant="ghost" size="sm" onClick={() => dialogRef.current?.close()}>
            Close
          </Button>
        </div>
      </dialog>
    </>
  );
}
