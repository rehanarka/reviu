import type { Metadata } from "next";

import { CardFilters } from "@/components/card-filters";
import { CardsTable } from "@/components/cards-table";
import { GenerateCardsForm } from "@/components/generate-cards-form";
import { Modal } from "@/components/modal";
import { cardController } from "@/controllers/card.controller";
import { CARD_STATUSES } from "@/interfaces/card";
import { requireAdmin } from "@/lib/auth";

import { generateCardsAction } from "./actions";

export const metadata: Metadata = {
  title: "Cards — Reviu",
};

export default async function DashboardPage(props: PageProps<"/dashboard">) {
  await requireAdmin();

  const searchParams = await props.searchParams;
  const statusFilter = typeof searchParams.status === "string" ? searchParams.status : undefined;
  const status = CARD_STATUSES.find((candidate) => candidate === statusFilter);
  const search = typeof searchParams.q === "string" ? searchParams.q : undefined;

  const cards = await cardController.listCards({ status: statusFilter, search });
  const isFiltered = Boolean(statusFilter || search);

  return (
    <div className="flex flex-col gap-7">
      <section className="flex flex-col gap-5 rounded-2xl border border-line bg-paper-deep/50 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div>
          <h1 className="font-display text-2xl text-ink">Cards</h1>
          <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-ink-soft">
            Every physical card maps to a code on your domain. Change a destination whenever you
            like. The printed QR and the NFC tag keep working.
          </p>
        </div>
        <Modal
          label="Generate cards"
          title="Generate cards"
          description="Codes continue from the last issued card and stay inactive until a business claims them."
          triggerVariant="primary"
          triggerSize="md"
        >
          <GenerateCardsForm action={generateCardsAction} />
        </Modal>
      </section>

      <section className="flex flex-col gap-4">
        <CardFilters status={status} search={search} />

        {cards.length > 0 ? (
          <CardsTable cards={cards} />
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-white/40 px-6 py-14 text-center">
            <p className="font-display text-lg text-ink">
              {isFiltered ? "No cards match that filter" : "No cards yet"}
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
              {isFiltered
                ? "Try another status, or clear the search."
                : "Generate a batch above, then issue the codes to your printers."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
