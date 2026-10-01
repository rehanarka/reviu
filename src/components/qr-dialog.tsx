"use client";

import Image from "next/image";

import { buttonStyles } from "@/components/button";
import { Modal } from "@/components/modal";

export function QrDialog({ cardId, code }: { cardId: string; code: string }) {
  const src = `/api/cards/${cardId}/qr`;

  return (
    <Modal
      label="View QR"
      title={code}
      description="Encodes a link on your domain. Scanning it redirects to the card's destination."
      width="sm"
    >
      <div className="flex justify-center rounded-xl border border-line bg-white p-3">
        <Image
          src={src}
          alt={`QR code for ${code}`}
          width={240}
          height={240}
          unoptimized
          className="size-56"
        />
      </div>

      <div className="mt-5 flex justify-end">
        <a
          href={src}
          download={`${code}.png`}
          className={buttonStyles({ variant: "primary", size: "sm" })}
        >
          Download PNG
        </a>
      </div>
    </Modal>
  );
}
