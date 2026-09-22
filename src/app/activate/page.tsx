import type { Metadata } from "next";

import { ActivateCardForm } from "@/components/activate-card-form";

import { activateCardAction } from "./actions";

export const metadata: Metadata = {
  title: "Activate your card — Reviu",
};

export default function ActivatePage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="reviu-rise w-full max-w-md">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
          Card activation
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight text-ink">Claim your card</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          The code and token are printed on the card. Once you activate it, every scan sends
          customers to your Google review page.
        </p>
        <div className="mt-7 rounded-2xl border border-line bg-paper-deep/60 p-6 sm:p-7">
          <ActivateCardForm action={activateCardAction} />
        </div>
      </div>
    </main>
  );
}
