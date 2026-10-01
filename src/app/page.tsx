import Link from "next/link";
import QRCode from "qrcode";

import { BrandMark } from "@/components/brand-mark";
import { buttonStyles } from "@/components/button";

const DEMO_CODE = "CARD-000001";

const STEPS = [
  {
    title: "Tap or scan",
    body: "The customer holds their phone near the card, or points the camera at the code. Your shop opens in their browser.",
  },
  {
    title: "We read the card",
    body: "Your domain looks up the code, checks the card is active, and finds the destination you saved.",
  },
  {
    title: "They land on Google",
    body: "The review page opens, already signed in to their Google account. They write it while the coffee is still hot.",
  },
];

const MECHANIC_ROWS = [
  { label: "Card", value: DEMO_CODE },
  { label: "Points to", value: "https://g.page/r/ChIJ…9f2a" },
  { label: "Last changed", value: "2 minutes ago" },
  { label: "Reprints", value: "none" },
];

export default async function Home() {
  const baseUrl = (process.env.APP_URL ?? "https://reviu.app").replace(/\/$/, "");
  const host = baseUrl.replace(/^https?:\/\//, "");

  const qrSvg = await QRCode.toString(`${baseUrl}/c/${DEMO_CODE}`, {
    type: "svg",
    margin: 1,
    width: 176,
    errorCorrectionLevel: "M",
    color: { dark: "#2b2622", light: "#ffffff" },
  });

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-line/70">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <BrandMark />
          <nav className="flex items-center gap-1 sm:gap-2">
            <a
              href="#how"
              className="hidden rounded-full px-3 py-2 text-sm text-ink-soft transition hover:text-ink sm:inline-flex"
            >
              How it works
            </a>
            <Link href="/activate" className={buttonStyles({ variant: "secondary", size: "sm" })}>
              Activate a card
            </Link>
            <Link
              href="/login"
              className="rounded-full px-3 py-2 text-sm text-ink-soft transition hover:text-ink"
            >
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b border-line/70">
          <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16 lg:py-24">
            <div>
              <p className="reviu-rise font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
                QR + NFC for Google reviews
              </p>
              <h1
                className="reviu-rise mt-5 font-display text-4xl leading-[1.05] tracking-[-0.01em] text-ink sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "60ms" }}
              >
                Get the review while they&apos;re still at the counter.
              </h1>
              <p
                className="reviu-rise mt-6 max-w-[46ch] text-base leading-relaxed text-ink-soft sm:text-lg"
                style={{ animationDelay: "140ms" }}
              >
                Reviu is a card with a QR code and an NFC tag. A customer taps it or scans it and
                lands straight on your Google review page. Nothing to install, nothing to type.
              </p>
              <div
                className="reviu-rise mt-8 flex flex-wrap items-center gap-3"
                style={{ animationDelay: "220ms" }}
              >
                <Link href="/activate" className={buttonStyles({ variant: "primary" })}>
                  Activate your card
                </Link>
                <a href="#how" className={buttonStyles({ variant: "secondary" })}>
                  See how it works
                </a>
              </div>
              <p
                className="reviu-rise mt-7 max-w-[42ch] text-sm leading-relaxed text-ink-soft"
                style={{ animationDelay: "300ms" }}
              >
                The destination lives in your dashboard, not on the card. Change it whenever you
                want and the printed code keeps working.
              </p>
            </div>

            <div className="relative">
              <div className="reviu-tilt-in relative mx-auto w-full max-w-[23rem] overflow-hidden rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_1px_2px_rgba(15,32,68,0.06),0_26px_50px_-30px_rgba(15,32,68,0.5)]">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-7 -top-7 size-20 rounded-full bg-accent/30"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -left-10 bottom-16 size-24 rounded-full bg-secondary/10"
                />

                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl leading-none text-primary">
                      Review <span className="text-secondary">Kami</span>
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                      Kopi Senja · Jakarta
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-secondary/40 bg-secondary/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-secondary">
                    NFC
                  </span>
                </div>

                <div className="relative mt-4 flex items-center gap-2">
                  <span aria-hidden className="font-mono text-sm tracking-[0.2em] text-accent">
                    ★★★★★
                  </span>
                  <span className="font-mono text-[11px] text-ink-soft">5.0 · 1,284 reviews</span>
                  <span aria-hidden className="ml-0.5 text-xs text-danger">
                    ♥
                  </span>
                </div>

                <div className="relative mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
                  <div className="relative">
                    <div className="rounded-2xl border-2 border-secondary bg-white p-2.5">
                      <div
                        className="size-24 [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
                        dangerouslySetInnerHTML={{ __html: qrSvg }}
                      />
                    </div>
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white">
                      Scan
                    </span>
                  </div>

                  <div className="flex justify-self-center">
                    <div className="flex aspect-square w-28 flex-col items-center justify-center gap-1.5 rounded-full border-2 border-secondary bg-secondary/5">
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-8 text-primary">
                        <path
                          d="M6 8.5a8 8 0 0 0 0 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M10 6.5a11 11 0 0 1 0 11"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M14 4.5a14 14 0 0 1 0 15"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-primary">
                        Tap
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                      Card code
                    </p>
                    <p className="mt-0.5 font-mono text-sm text-primary">{DEMO_CODE}</p>
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                    Tap or scan
                  </p>
                </div>
              </div>

              <p className="mt-7 text-center font-mono text-[11px] tracking-[0.06em] text-ink-soft">
                {host}/c/{DEMO_CODE}
              </p>
            </div>
          </div>
        </section>

        <section id="how" className="border-b border-line/70">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Three seconds, start to review</h2>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-ink-soft">
              No app, no sign-up. The card does the asking at the exact moment the customer is
              happiest with you.
            </p>

            <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-0">
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="lg:border-t lg:border-line lg:px-8 lg:first:pl-0 lg:last:pr-0"
                >
                  <div className="flex items-baseline gap-3 lg:pt-6">
                    <span aria-hidden className="font-mono text-xs text-secondary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl text-ink">{step.title}</h3>
                  </div>
                  <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-line/70 bg-paper-deep/40">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
            <div>
              <h2 className="font-display text-3xl text-ink sm:text-4xl">
                Change the destination, not the card
              </h2>
              <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink-soft">
                New review page, new location, new client? Edit one field. The code printed on the
                card never moves, so nothing ends up in a drawer.
              </p>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
                Nothing to reprint
              </p>
            </div>

            <dl className="divide-y divide-line rounded-2xl border border-line bg-white/70 p-5 sm:p-6">
              {MECHANIC_ROWS.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                    {row.label}
                  </dt>
                  <dd className="truncate font-mono text-sm text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-b border-line/70">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-20">
            <div>
              <h2 className="font-display text-3xl text-ink sm:text-4xl">Put a card on the counter.</h2>
              <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-ink-soft">
                Already have one? Activation takes the code and token printed on the back.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/activate" className={buttonStyles({ variant: "primary" })}>
                Activate your card
              </Link>
              <Link href="/login" className={buttonStyles({ variant: "secondary" })}>
                Admin sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <BrandMark />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
            Printed with a QR code and an NTAG215 tag
          </p>
        </div>
      </footer>
    </div>
  );
}
