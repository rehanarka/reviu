import Link from "next/link";

import { markQrCreatedAction, setCardStatusAction } from "@/app/dashboard/actions";
import { Button, buttonStyles } from "@/components/button";
import { CardStatusBadge } from "@/components/card-status-badge";
import { QrDialog } from "@/components/qr-dialog";
import type { CardSummary } from "@/interfaces/card";

export function CardsTable({ cards }: { cards: CardSummary[] }) {
  return (
    <ul className="overflow-hidden rounded-2xl border border-line bg-white/60">
      {cards.map((card) => (
        <li
          key={card.id}
          className="grid grid-cols-1 gap-3 border-b border-line px-4 py-4 last:border-b-0 md:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1.3fr)_auto] md:items-center md:gap-5"
        >
          <div className="min-w-0">
            <p className="font-mono text-sm text-ink">{card.code}</p>
            <p className="truncate text-sm text-ink-soft">{card.businessName ?? "Not claimed yet"}</p>
          </div>

          <CardStatusBadge status={card.status} />

          <div className="min-w-0">
            {card.googleReviewUrl ? (
              <p className="truncate font-mono text-xs text-ink-soft" title={card.googleReviewUrl}>
                {card.googleReviewUrl}
              </p>
            ) : (
              <p className="text-xs text-ink-soft">No destination set</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 md:justify-end">
            {card.status === "active" ? (
              <form action={setCardStatusAction}>
                <input type="hidden" name="id" value={card.id} />
                <input type="hidden" name="status" value="disabled" />
                <Button type="submit" variant="secondary" size="sm">
                  Disable
                </Button>
              </form>
            ) : null}

            {card.status === "disabled" ? (
              <form action={setCardStatusAction}>
                <input type="hidden" name="id" value={card.id} />
                <input type="hidden" name="status" value="active" />
                <Button type="submit" variant="secondary" size="sm">
                  Enable
                </Button>
              </form>
            ) : null}

            {card.qrCreatedAt ? (
              <QrDialog cardId={card.id} code={card.code} />
            ) : (
              <form action={markQrCreatedAction}>
                <input type="hidden" name="id" value={card.id} />
                <Button type="submit" variant="secondary" size="sm">
                  Create QR
                </Button>
              </form>
            )}

            <Link
              href={`/dashboard/cards/${card.id}`}
              className={buttonStyles({ variant: "ghost", size: "sm" })}
            >
              Edit
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
