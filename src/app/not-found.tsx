import Link from "next/link";

import { Notice } from "@/components/notice";

export default function NotFound() {
  return (
    <Notice eyebrow="404" title="We can't find that card">
      <p>The link may be mistyped, or the card was never issued.</p>
      <Link
        href="/activate"
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition hover:bg-ink/85"
      >
        Activate a card
      </Link>
    </Notice>
  );
}
