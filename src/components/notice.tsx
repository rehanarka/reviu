import type { ReactNode } from "react";

type NoticeProps = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
};

export function Notice({ eyebrow, title, children }: NoticeProps) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-20">
      <div className="reviu-rise w-full max-w-md rounded-2xl border border-line bg-paper-deep/70 p-7 text-center">
        {eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 font-display text-xl text-ink">{title}</h1>
        {children ? <div className="mt-3 text-sm leading-relaxed text-ink-soft">{children}</div> : null}
      </div>
    </main>
  );
}
