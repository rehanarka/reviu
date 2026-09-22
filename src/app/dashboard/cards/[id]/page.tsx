import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button, buttonStyles } from "@/components/button";
import { CardStatusBadge } from "@/components/card-status-badge";
import { CopyField } from "@/components/copy-field";
import { EditCardForm } from "@/components/edit-card-form";
import { cardController } from "@/controllers/card.controller";
import { requireAdmin } from "@/lib/auth";

import { markQrCreatedAction, setCardStatusAction, updateCardAction } from "../../actions";

export default async function CardDetailPage(props: PageProps<"/dashboard/cards/[id]">) {
  await requireAdmin();

  const { id } = await props.params;
  const card = await cardController.getCardDetail(id);

  if (!card) {
    notFound();
  }

  const qrSrc = `/api/cards/${card.id}/qr`;

  return (
    <div className="flex flex-col gap-7">
      <div>
        <Link
          href="/dashboard"
          className="text-sm font-medium text-ink-soft transition hover:text-ink"
        >
          ← All cards
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="font-mono text-xl text-ink">{card.code}</h1>
          <CardStatusBadge status={card.status} />
        </div>
        <p className="mt-2 text-sm text-ink-soft">
          Issued {card.createdAt.toISOString().slice(0, 10)}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start">
        <section className="rounded-2xl border border-line bg-white/60 p-5 sm:p-6">
          <h2 className="font-display text-lg text-ink">Destination</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            The QR and NFC tag point at this domain. Saving a destination switches the card on
            straight away, so a scan redirects to that page.
          </p>
          <div className="mt-5">
            <EditCardForm action={updateCardAction} card={card} />
          </div>
        </section>

        <div className="flex flex-col gap-6">
          <section className="rounded-2xl border border-line bg-white/60 p-5 sm:p-6">
            <h2 className="font-display text-lg text-ink">Hand this to the business</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              These are printed on the card. The business enters both at /activate to claim it
              themselves, or you can activate it for them by saving a destination.
            </p>
            <div className="mt-2 divide-y divide-line">
              <CopyField label="Card code" value={card.code} />
              <CopyField label="Activation token" value={card.activationToken} />
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white/60 p-5 sm:p-6">
            <h2 className="font-display text-lg text-ink">QR code</h2>

            {card.qrCreatedAt ? (
              <>
                <div className="mt-4 flex justify-center rounded-xl border border-line bg-white p-3">
                  <Image
                    src={qrSrc}
                    alt={`QR code for ${card.code}`}
                    width={220}
                    height={220}
                    unoptimized
                    className="size-52"
                  />
                </div>
                <p className="mt-3 font-mono text-[11px] text-ink-soft">/c/{card.code}</p>
                <a
                  href={qrSrc}
                  download={`${card.code}.png`}
                  className={`${buttonStyles({ variant: "secondary", size: "sm" })} mt-4`}
                >
                  Download PNG
                </a>
              </>
            ) : (
              <>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  Generate the QR once the destination is right. It encodes a link on your domain,
                  so a later change costs nothing to reprint.
                </p>
                <form action={markQrCreatedAction} className="mt-4">
                  <input type="hidden" name="id" value={card.id} />
                  <Button type="submit" variant="primary">
                    Create QR
                  </Button>
                </form>
              </>
            )}
          </section>

          <section className="rounded-2xl border border-line bg-white/60 p-5 sm:p-6">
            <h2 className="font-display text-lg text-ink">Status</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              {card.status === "active"
                ? "Live. Every scan redirects to the destination."
                : card.status === "disabled"
                  ? "Turned off. Scans show a notice instead of redirecting."
                  : "Not live yet. Save a destination on the left and it switches on."}
            </p>

            {card.status === "active" ? (
              <form action={setCardStatusAction} className="mt-4">
                <input type="hidden" name="id" value={card.id} />
                <input type="hidden" name="status" value="disabled" />
                <Button type="submit" variant="secondary">
                  Disable this card
                </Button>
              </form>
            ) : null}

            {card.status === "disabled" ? (
              <form action={setCardStatusAction} className="mt-4">
                <input type="hidden" name="id" value={card.id} />
                <input type="hidden" name="status" value="active" />
                <Button type="submit" variant="secondary">
                  Turn it back on
                </Button>
              </form>
            ) : null}
          </section>
        </div>
      </div>
    </div>
  );
}
