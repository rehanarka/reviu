import type { Metadata } from "next";

import { ActivateCardForm } from "@/components/activate-card-form";

import { activateCardAction } from "./actions";

export const metadata: Metadata = {
  title: "Activate your card — Reviu",
};

export default async function ActivatePage(props: PageProps<"/activate">) {
  const searchParams = await props.searchParams;
  const code = typeof searchParams.code === "string" ? searchParams.code : undefined;

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="reviu-rise w-full max-w-md">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
          Card activation
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight text-ink">Claim your card</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Enter the card code and the activation token that came with the card. Once activated,
          every scan sends customers to your Google review page.
        </p>
        <div className="mt-7 rounded-2xl border border-line bg-paper-deep/60 p-6 sm:p-7">
          <ActivateCardForm action={activateCardAction} defaultCardCode={code} />
        </div>
      </div>
    </main>
  );
}
